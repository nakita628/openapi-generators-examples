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

export function getAppsKey() {
  return ['apps'] as const
}

export function getChangepasswordKey() {
  return ['changepassword'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getRefreshKey() {
  return ['refresh'] as const
}

export function getRegisterKey() {
  return ['register'] as const
}

export function getSendpasswordKey() {
  return ['sendpassword'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getAppsQueryKey(options?: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions(options?: Parameters<typeof client.apps.get>[0]) {
  return {
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.get({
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

export function getPostAppsMutationKey() {
  return ['apps', '/apps', 'POST'] as const
}

export function getPostAppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.apps.post>[0]
      options: Parameters<typeof client.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApps<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.apps.post>[0]
            options: Parameters<typeof client.apps.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsAccessInviteAccessTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.access.invite>[0]>,
) {
  return ['apps', '/apps/access/invite/{accessToken}', toValue(params)] as const
}

export function getAppsAccessInviteAccessTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.access.invite>[0]>,
  options?: Parameters<ReturnType<typeof client.apps.access.invite>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAccessInviteAccessTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.access
        .invite(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAccessInviteAccessToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.access.invite>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAccessInviteAccessTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps.access.invite>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAccessInviteAccessTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.access
          .invite(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsAccessInviteAccessTokenMutationKey() {
  return ['apps', '/apps/access/invite/{accessToken}', 'DELETE'] as const
}

export function getDeleteAppsAccessInviteAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps.access.invite>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps.access.invite>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apps.access.invite>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAccessInviteAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.access.invite(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAccessInviteAccessToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.access.invite>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps.access.invite>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.apps.access.invite>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAccessInviteAccessTokenMutationOptions<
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

export function getPostAppsAccessInviteAccessTokenRegisterMutationKey() {
  return ['apps', '/apps/access/invite/{accessToken}/register', 'POST'] as const
}

export function getPostAppsAccessInviteAccessTokenRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps.access.invite>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps.access.invite>['register']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps.access.invite>['register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAccessInviteAccessTokenRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.access
        .invite(toValue(params))
        .register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAccessInviteAccessTokenRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.access.invite>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.access.invite>['register']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps.access.invite>['register']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps.access.invite>['register']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAccessInviteAccessTokenRegisterMutationOptions<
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

export function getAppsAppIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return ['apps', '/apps/{appId}', toValue(params)] as const
}

export function getAppsAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/access', toValue(params), keyArgs] as const
}

export function getAppsAppIdAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['access']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccessQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccessQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .access.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdAccessInviteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['access']['invite']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/access/invite', toValue(params), keyArgs] as const
}

export function getAppsAppIdAccessInviteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['access']['invite']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccessInviteQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .access.invite.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccessInvite<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccessInviteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['access']['invite']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccessInviteQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .access.invite.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdAccessInviteMutationKey() {
  return ['apps', '/apps/{appId}/access/invite', 'POST'] as const
}

export function getPostAppsAppIdAccessInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['access']['invite']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['access']['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccessInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).access.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdAccessInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['invite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['access']['invite']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['access']['invite']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdAccessInviteMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdAccessInviteIdMutationKey() {
  return ['apps', '/apps/{appId}/access/invite/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAccessInviteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']['invite']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAccessInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .access.invite(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdAccessInviteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']['invite']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['access']['invite']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdAccessInviteIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdAccessProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/access/profiles', toValue(params)] as const
}

export function getAppsAppIdAccessProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['access']['profiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccessProfilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .access.profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccessProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['access']['profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccessProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['access']['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccessProfilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .access.profiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdAccessUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']>[0]>,
) {
  return ['apps', '/apps/{appId}/access/{userId}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdAccessUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccessUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .access(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccessUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccessUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccessUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .access(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdAccessUserIdMutationKey() {
  return ['apps', '/apps/{appId}/access/{userId}', 'POST'] as const
}

export function getPostAppsAppIdAccessUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccessUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .access(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdAccessUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdAccessUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdAccessUserIdMutationKey() {
  return ['apps', '/apps/{appId}/access/{userId}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAccessUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAccessUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .access(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdAccessUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['access']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['access']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdAccessUserIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdAccountcategoriesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/accountcategories/', toValue(params), keyArgs] as const
}

export function getAppsAppIdAccountcategoriesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccountcategoriesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accountcategories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccountcategoriesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccountcategoriesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccountcategoriesIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .accountcategories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdAccountcategoriesIndexMutationKey() {
  return ['apps', '/apps/{appId}/accountcategories/', 'POST'] as const
}

export function getPostAppsAppIdAccountcategoriesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['accountcategories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountcategoriesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accountcategories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdAccountcategoriesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accountcategories']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['accountcategories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['accountcategories']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdAccountcategoriesIndexMutationOptions<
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

export function getAppsAppIdAccountcategoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accountcategories']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/accountcategories/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdAccountcategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accountcategories']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccountcategoriesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accountcategories(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccountcategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accountcategories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccountcategoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccountcategoriesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .accountcategories(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdAccountcategoriesIdMutationKey() {
  return ['apps', '/apps/{appId}/accountcategories/{id}', 'POST'] as const
}

export function getPostAppsAppIdAccountcategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accountcategories']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountcategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accountcategories(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdAccountcategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accountcategories']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accountcategories']>['post']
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
  const mutationDefaults = getPostAppsAppIdAccountcategoriesIdMutationOptions<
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

export function getDeleteAppsAppIdAccountcategoriesIdMutationKey() {
  return ['apps', '/apps/{appId}/accountcategories/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAccountcategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accountcategories']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAccountcategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accountcategories(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdAccountcategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accountcategories']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accountcategories']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdAccountcategoriesIdMutationOptions<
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

export function getAppsAppIdAccountingEntriesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['accounting_entries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/accounting_entries/', toValue(params), keyArgs] as const
}

export function getAppsAppIdAccountingEntriesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['accounting_entries']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccountingEntriesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accounting_entries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccountingEntriesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounting_entries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccountingEntriesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['accounting_entries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccountingEntriesIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .accounting_entries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdAccountsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/accounts/', toValue(params), keyArgs] as const
}

export function getAppsAppIdAccountsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['accounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccountsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccountsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccountsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccountsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .accounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdAccountsIndexMutationKey() {
  return ['apps', '/apps/{appId}/accounts/', 'POST'] as const
}

export function getPostAppsAppIdAccountsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['accounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdAccountsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['accounts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['accounts']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdAccountsIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdAccountsBatchMutationKey() {
  return ['apps', '/apps/{appId}/accounts/batch', 'POST'] as const
}

export function getPostAppsAppIdAccountsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['accounts']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['accounts']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).accounts.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdAccountsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['accounts']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['accounts']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['accounts']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdAccountsBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accounts']>[0]>,
) {
  return ['apps', '/apps/{appId}/accounts/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accounts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAccountsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAccountsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .accounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdAccountsIdMutationKey() {
  return ['apps', '/apps/{appId}/accounts/{id}', 'POST'] as const
}

export function getPostAppsAppIdAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accounts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accounts(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdAccountsIdMutationKey() {
  return ['apps', '/apps/{appId}/accounts/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAccountsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accounts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAccountsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .accounts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['accounts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['accounts']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdAccountsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdApikeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['apikeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/apikeys', toValue(params), keyArgs] as const
}

export function getAppsAppIdApikeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['apikeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdApikeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .apikeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdApikeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdApikeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['apikeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdApikeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .apikeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdApikeysMutationKey() {
  return ['apps', '/apps/{appId}/apikeys', 'POST'] as const
}

export function getPostAppsAppIdApikeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['apikeys']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['apikeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdApikeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['apikeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['apikeys']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['apikeys']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdApikeysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppsAppIdApikeysIdMutationKey() {
  return ['apps', '/apps/{appId}/apikeys/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdApikeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['apikeys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdApikeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .apikeys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdApikeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['apikeys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['apikeys']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdApikeysIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdApipartnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['apipartners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/apipartners', toValue(params), keyArgs] as const
}

export function getAppsAppIdApipartnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['apipartners']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdApipartnersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .apipartners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdApipartners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['apipartners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdApipartnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['apipartners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdApipartnersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .apipartners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/attachments', toValue(params), keyArgs] as const
}

export function getAppsAppIdAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['attachments']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAttachmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .attachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAttachments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['attachments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAttachmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .attachments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAppsAppIdAttachmentsMutationKey() {
  return ['apps', '/apps/{appId}/attachments', 'PUT'] as const
}

export function getPutAppsAppIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['attachments']['put']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['attachments']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppsAppIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).attachments.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppsAppIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['attachments']['put']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['attachments']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppsAppIdAttachmentsMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdAttachmentsMutationKey() {
  return ['apps', '/apps/{appId}/attachments', 'POST'] as const
}

export function getPostAppsAppIdAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['attachments']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdAttachments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['attachments']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['attachments']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdAttachmentsMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdAttachmentsDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['attachments']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/attachments/download', toValue(params), keyArgs] as const
}

export function getAppsAppIdAttachmentsDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['attachments']['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAttachmentsDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .attachments.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAttachmentsDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAttachmentsDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['attachments']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAttachmentsDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .attachments.download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdAttachmentsSapDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/attachments/sap-download', toValue(params), keyArgs] as const
}

export function getAppsAppIdAttachmentsSapDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAttachmentsSapDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .attachments['sap-download'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAttachmentsSapDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAttachmentsSapDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['attachments']['sap-download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAttachmentsSapDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .attachments['sap-download'].get({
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

export function getAppsAppIdAttachmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['attachments']>[0]>,
) {
  return ['apps', '/apps/{appId}/attachments/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdAttachmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['attachments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAttachmentsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .attachments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAttachmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['attachments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAttachmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdAttachmentsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .attachments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsAppIdAttachmentsIdMutationKey() {
  return ['apps', '/apps/{appId}/attachments/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdAttachmentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['attachments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdAttachmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .attachments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdAttachmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['attachments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['attachments']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdAttachmentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdAttachmentsIdPdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/attachments/{id}/pdf',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdAttachmentsIdPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['attachments']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdAttachmentsIdPdfQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .attachments(toValue(params2))
        .pdf.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdAttachmentsIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['attachments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdAttachmentsIdPdfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.apps>['attachments']>['pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdAttachmentsIdPdfQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .attachments(toValue(params2))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdBankdetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/bankdetails', toValue(params), keyArgs] as const
}

export function getAppsAppIdBankdetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdBankdetailsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .bankdetails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdBankdetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdBankdetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdBankdetailsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .bankdetails.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdBankdetailsMutationKey() {
  return ['apps', '/apps/{appId}/bankdetails', 'POST'] as const
}

export function getPostAppsAppIdBankdetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['bankdetails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdBankdetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).bankdetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdBankdetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['bankdetails']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['bankdetails']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['bankdetails']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdBankdetailsMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdBankdetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['bankdetails']>[0]>,
) {
  return ['apps', '/apps/{appId}/bankdetails/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdBankdetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['bankdetails']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdBankdetailsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .bankdetails(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdBankdetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['bankdetails']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdBankdetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdBankdetailsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .bankdetails(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdBankdetailsIdMutationKey() {
  return ['apps', '/apps/{appId}/bankdetails/{id}', 'POST'] as const
}

export function getPostAppsAppIdBankdetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['bankdetails']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdBankdetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .bankdetails(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdBankdetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['bankdetails']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['bankdetails']>['post']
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
  const mutationDefaults = getPostAppsAppIdBankdetailsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdBankdetailsIdMutationKey() {
  return ['apps', '/apps/{appId}/bankdetails/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdBankdetailsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['bankdetails']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdBankdetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .bankdetails(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdBankdetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['bankdetails']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['bankdetails']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdBankdetailsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdBanksIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/banks/', toValue(params)] as const
}

export function getAppsAppIdBanksIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['banks']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdBanksIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .banks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdBanksIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdBanksIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['banks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdBanksIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .banks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsAppIdBanksIndexMutationKey() {
  return ['apps', '/apps/{appId}/banks/', 'DELETE'] as const
}

export function getDeleteAppsAppIdBanksIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['banks']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['banks']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdBanksIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).banks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdBanksIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['banks']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['banks']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdBanksIndexMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdBanksConnectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/banks/connect', toValue(params)] as const
}

export function getAppsAppIdBanksConnectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['banks']['connect']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdBanksConnectQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .banks.connect.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdBanksConnect<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['connect']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdBanksConnectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['banks']['connect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdBanksConnectQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .banks.connect.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdBanksSynchronizeMutationKey() {
  return ['apps', '/apps/{appId}/banks/synchronize', 'POST'] as const
}

export function getPostAppsAppIdBanksSynchronizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['synchronize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['synchronize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['banks']['synchronize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['banks']['synchronize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdBanksSynchronizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .banks.synchronize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdBanksSynchronize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['synchronize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['banks']['synchronize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['banks']['synchronize']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['banks']['synchronize']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdBanksSynchronizeMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdBanksIdFunnelEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/banks/{id}/funnel/edit',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdBanksIdFunnelEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdBanksIdFunnelEditQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .banks(toValue(params2))
        .funnel.edit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdBanksIdFunnelEdit<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdBanksIdFunnelEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['edit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdBanksIdFunnelEditQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .banks(toValue(params2))
          .funnel.edit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdBanksIdFunnelSyncQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/banks/{id}/funnel/sync',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdBanksIdFunnelSyncQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdBanksIdFunnelSyncQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .banks(toValue(params2))
        .funnel.sync.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdBanksIdFunnelSync<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdBanksIdFunnelSyncQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['sync']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdBanksIdFunnelSyncQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .banks(toValue(params2))
          .funnel.sync.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdBanksIdFunnelValidateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/banks/{id}/funnel/validate',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdBanksIdFunnelValidateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdBanksIdFunnelValidateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .banks(toValue(params2))
        .funnel.validate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdBanksIdFunnelValidate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdBanksIdFunnelValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['banks']>['funnel']['validate']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdBanksIdFunnelValidateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .banks(toValue(params2))
          .funnel.validate.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdBanksIdSelectAccountsMutationKey() {
  return ['apps', '/apps/{appId}/banks/{id}/select_accounts', 'POST'] as const
}

export function getPostAppsAppIdBanksIdSelectAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdBanksIdSelectAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .banks(toValue(params2))
        .select_accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdBanksIdSelectAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['banks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['banks']>['select_accounts']['post']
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
  const mutationDefaults = getPostAppsAppIdBanksIdSelectAccountsMutationOptions<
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

export function getAppsAppIdCashflowsourcesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/cashflowsources/', toValue(params), keyArgs] as const
}

export function getAppsAppIdCashflowsourcesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdCashflowsourcesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .cashflowsources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdCashflowsourcesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdCashflowsourcesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdCashflowsourcesIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .cashflowsources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdCashflowsourcesIndexMutationKey() {
  return ['apps', '/apps/{appId}/cashflowsources/', 'POST'] as const
}

export function getPostAppsAppIdCashflowsourcesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdCashflowsourcesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).cashflowsources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdCashflowsourcesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['cashflowsources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['cashflowsources']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdCashflowsourcesIndexMutationOptions<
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

export function getAppsAppIdCashflowsourcesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0]>,
) {
  return ['apps', '/apps/{appId}/cashflowsources/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdCashflowsourcesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdCashflowsourcesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .cashflowsources(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdCashflowsourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdCashflowsourcesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdCashflowsourcesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .cashflowsources(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdCashflowsourcesIdMutationKey() {
  return ['apps', '/apps/{appId}/cashflowsources/{id}', 'POST'] as const
}

export function getPostAppsAppIdCashflowsourcesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdCashflowsourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .cashflowsources(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdCashflowsourcesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['post']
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
  const mutationDefaults = getPostAppsAppIdCashflowsourcesIdMutationOptions<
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

export function getDeleteAppsAppIdCashflowsourcesIdMutationKey() {
  return ['apps', '/apps/{appId}/cashflowsources/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdCashflowsourcesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdCashflowsourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .cashflowsources(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdCashflowsourcesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['cashflowsources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['cashflowsources']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdCashflowsourcesIdMutationOptions<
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

export function getPostAppsAppIdContactsMergeMutationKey() {
  return ['apps', '/apps/{appId}/contacts/merge', 'POST'] as const
}

export function getPostAppsAppIdContactsMergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['contacts']['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['contacts']['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['contacts']['merge']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['contacts']['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdContactsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).contacts.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdContactsMerge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['contacts']['merge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['contacts']['merge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['contacts']['merge']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['contacts']['merge']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdContactsMergeMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdEmailBatchMutationKey() {
  return ['apps', '/apps/{appId}/email/batch', 'POST'] as const
}

export function getPostAppsAppIdEmailBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['email']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['email']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['email']['batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['email']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdEmailBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).email.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdEmailBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['email']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['email']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['email']['batch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['email']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdEmailBatchMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdEmailDocumentMutationKey() {
  return ['apps', '/apps/{appId}/email/document', 'POST'] as const
}

export function getPostAppsAppIdEmailDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['email']['document']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['email']['document']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['email']['document']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['email']['document']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdEmailDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).email.document.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdEmailDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['email']['document']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['email']['document']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['email']['document']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['email']['document']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdEmailDocumentMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdEstablishmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['establishments']>[0]>,
) {
  return ['apps', '/apps/{appId}/establishments/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdEstablishmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['establishments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdEstablishmentsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .establishments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdEstablishmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['establishments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdEstablishmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdEstablishmentsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .establishments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdEstablishmentsIdMutationKey() {
  return ['apps', '/apps/{appId}/establishments/{id}', 'POST'] as const
}

export function getPostAppsAppIdEstablishmentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['establishments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdEstablishmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .establishments(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdEstablishmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['establishments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['establishments']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['establishments']>['post']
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
  const mutationDefaults = getPostAppsAppIdEstablishmentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdEstablishmentsIdMutationKey() {
  return ['apps', '/apps/{appId}/establishments/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdEstablishmentsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['establishments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdEstablishmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .establishments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdEstablishmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['establishments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['establishments']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdEstablishmentsIdMutationOptions<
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

export function getAppsAppIdExportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/exports', toValue(params), keyArgs] as const
}

export function getAppsAppIdExportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['exports']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdExportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .exports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdExports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdExportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdExportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .exports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdExportsMutationKey() {
  return ['apps', '/apps/{appId}/exports', 'POST'] as const
}

export function getPostAppsAppIdExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['exports']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['exports']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['exports']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdExportsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsAppIdExportsAcdComptaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/exports/acd_compta', toValue(params)] as const
}

export function getAppsAppIdExportsAcdComptaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdExportsAcdComptaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .exports.acd_compta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdExportsAcdCompta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdExportsAcdComptaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdExportsAcdComptaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .exports.acd_compta.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdExportsAcdComptaMutationKey() {
  return ['apps', '/apps/{appId}/exports/acd_compta', 'POST'] as const
}

export function getPostAppsAppIdExportsAcdComptaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdExportsAcdComptaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .exports.acd_compta.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdExportsAcdCompta<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['exports']['acd_compta']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdExportsAcdComptaMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdExportsDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['exports']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/exports/download', toValue(params), keyArgs] as const
}

export function getAppsAppIdExportsDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['exports']['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdExportsDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .exports.download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdExportsDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdExportsDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['exports']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdExportsDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .exports.download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdExportsMonthsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/exports/months', toValue(params)] as const
}

export function getAppsAppIdExportsMonthsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['exports']['months']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdExportsMonthsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .exports.months.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdExportsMonths<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['exports']['months']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdExportsMonthsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['exports']['months']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdExportsMonthsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .exports.months.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdExportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['exports']>[0]>,
) {
  return ['apps', '/apps/{appId}/exports/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdExportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['exports']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdExportsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .exports(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdExportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['exports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdExportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdExportsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .exports(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsAppIdExportsIdMutationKey() {
  return ['apps', '/apps/{appId}/exports/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdExportsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['exports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdExportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .exports(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdExportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['exports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['exports']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdExportsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices', toValue(params), keyArgs] as const
}

export function getAppsAppIdInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdInvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdInvoicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .invoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdInvoicesMutationKey() {
  return ['apps', '/apps/{appId}/invoices', 'POST'] as const
}

export function getPostAppsAppIdInvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['invoices']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['invoices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['invoices']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['invoices']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdInvoicesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdInvoicesBatchMutationKey() {
  return ['apps', '/apps/{appId}/invoices/batch', 'POST'] as const
}

export function getPostAppsAppIdInvoicesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).invoices.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdInvoicesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdInvoicesBatchMutationKey() {
  return ['apps', '/apps/{appId}/invoices/batch', 'DELETE'] as const
}

export function getDeleteAppsAppIdInvoicesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdInvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdInvoicesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['batch']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['invoices']['batch']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdInvoicesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdInvoicesDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['invoices']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices/download', toValue(params), keyArgs] as const
}

export function getAppsAppIdInvoicesDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['invoices']['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdInvoicesDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdInvoicesDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdInvoicesDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['invoices']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdInvoicesDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .invoices.download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdInvoicesFreshMutationKey() {
  return ['apps', '/apps/{appId}/invoices/fresh', 'POST'] as const
}

export function getPostAppsAppIdInvoicesFreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['fresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['fresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['invoices']['fresh']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['invoices']['fresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesFreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).invoices.fresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesFresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['fresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['fresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['invoices']['fresh']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['invoices']['fresh']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdInvoicesFreshMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdInvoicesNextnumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices/nextnumber', toValue(params), keyArgs] as const
}

export function getAppsAppIdInvoicesNextnumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdInvoicesNextnumberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices.nextnumber.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdInvoicesNextnumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdInvoicesNextnumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['invoices']['nextnumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdInvoicesNextnumberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .invoices.nextnumber.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdInvoicesStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/invoices/statistics', toValue(params), keyArgs] as const
}

export function getAppsAppIdInvoicesStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['invoices']['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdInvoicesStatisticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices.statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdInvoicesStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['invoices']['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdInvoicesStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['invoices']['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdInvoicesStatisticsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .invoices.statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdInvoicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return ['apps', '/apps/{appId}/invoices/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdInvoicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdInvoicesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdInvoicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdInvoicesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .invoices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdInvoicesIdMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdInvoicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdInvoicesIdMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdInvoicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdInvoicesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['post']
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
  const mutationDefaults = getPostAppsAppIdInvoicesIdAttachMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdInvoicesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdInvoicesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdInvoicesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdInvoicesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['attach']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdInvoicesIdAttachMutationOptions<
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

export function getPostAppsAppIdInvoicesIdAvoidMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/avoid', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdAvoidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdAvoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .avoid.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesIdAvoid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['avoid']['post']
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
  const mutationDefaults = getPostAppsAppIdInvoicesIdAvoidMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdInvoicesIdDuplicateMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/duplicate', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesIdDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['duplicate']['post']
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
  const mutationDefaults = getPostAppsAppIdInvoicesIdDuplicateMutationOptions<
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

export function getPostAppsAppIdInvoicesIdFinalizeMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/finalize', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdFinalizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .finalize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesIdFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['finalize']['post']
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
  const mutationDefaults = getPostAppsAppIdInvoicesIdFinalizeMutationOptions<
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

export function getAppsAppIdInvoicesIdPdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/invoices/{id}/pdf',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdInvoicesIdPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdInvoicesIdPdfQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdInvoicesIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdInvoicesIdPdfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdInvoicesIdPdfQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .invoices(toValue(params2))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdInvoicesIdPreviewJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/invoices/{id}/preview.jpg',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdInvoicesIdPreviewJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdInvoicesIdPreviewJpgQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        ['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdInvoicesIdPreviewJpg<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdInvoicesIdPreviewJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['invoices']>['preview.jpg']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdInvoicesIdPreviewJpgQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .invoices(toValue(params2))
          ['preview.jpg'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdInvoicesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/tag', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['post']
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
  const mutationDefaults = getPostAppsAppIdInvoicesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdInvoicesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/tag', 'DELETE'] as const
}

export function getDeleteAppsAppIdInvoicesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdInvoicesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .tag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdInvoicesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['tag']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdInvoicesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdInvoicesIdUpdatestatusMutationKey() {
  return ['apps', '/apps/{appId}/invoices/{id}/updatestatus', 'POST'] as const
}

export function getPostAppsAppIdInvoicesIdUpdatestatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdInvoicesIdUpdatestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .invoices(toValue(params2))
        .updatestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdInvoicesIdUpdatestatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['invoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['invoices']>['updatestatus']['post']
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
  const mutationDefaults = getPostAppsAppIdInvoicesIdUpdatestatusMutationOptions<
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

export function getAppsAppIdLogsAutoreconcileIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/logs/autoreconcile/', toValue(params), keyArgs] as const
}

export function getAppsAppIdLogsAutoreconcileIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdLogsAutoreconcileIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .logs.autoreconcile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdLogsAutoreconcileIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdLogsAutoreconcileIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdLogsAutoreconcileIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .logs.autoreconcile.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdLogsAutoreconcileIndexMutationKey() {
  return ['apps', '/apps/{appId}/logs/autoreconcile/', 'POST'] as const
}

export function getPostAppsAppIdLogsAutoreconcileIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdLogsAutoreconcileIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .logs.autoreconcile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdLogsAutoreconcileIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdLogsAutoreconcileIndexMutationOptions<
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

export function getDeleteAppsAppIdLogsAutoreconcileIndexMutationKey() {
  return ['apps', '/apps/{appId}/logs/autoreconcile/', 'DELETE'] as const
}

export function getDeleteAppsAppIdLogsAutoreconcileIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdLogsAutoreconcileIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .logs.autoreconcile.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdLogsAutoreconcileIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['logs']['autoreconcile']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdLogsAutoreconcileIndexMutationOptions<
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

export function getAppsAppIdOrganizationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/organization', toValue(params)] as const
}

export function getAppsAppIdOrganizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['organization']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdOrganizationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .organization.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdOrganizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['organization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdOrganizationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .organization.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdOrganizationMutationKey() {
  return ['apps', '/apps/{appId}/organization', 'POST'] as const
}

export function getPostAppsAppIdOrganizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['organization']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['organization']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).organization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organization']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['organization']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['organization']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdOrganizationMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdOrganizationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['organizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/organizations', toValue(params), keyArgs] as const
}

export function getAppsAppIdOrganizationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['organizations']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdOrganizationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .organizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdOrganizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['organizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdOrganizationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .organizations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdOrganizationsMutationKey() {
  return ['apps', '/apps/{appId}/organizations', 'POST'] as const
}

export function getPostAppsAppIdOrganizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['organizations']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['organizations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdOrganizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['organizations']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['organizations']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdOrganizationsMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdOrganizationsBatchMutationKey() {
  return ['apps', '/apps/{appId}/organizations/batch', 'POST'] as const
}

export function getPostAppsAppIdOrganizationsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['organizations']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['organizations']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdOrganizationsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .organizations.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdOrganizationsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['organizations']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['organizations']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['organizations']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdOrganizationsBatchMutationOptions<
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

export function getAppsAppIdOrganizationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
) {
  return ['apps', '/apps/{appId}/organizations/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdOrganizationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdOrganizationsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .organizations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdOrganizationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdOrganizationsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .organizations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdOrganizationsIdMutationKey() {
  return ['apps', '/apps/{appId}/organizations/{id}', 'POST'] as const
}

export function getPostAppsAppIdOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .organizations(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdOrganizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['organizations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['organizations']>['post']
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
  const mutationDefaults = getPostAppsAppIdOrganizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdOrganizationsIdMutationKey() {
  return ['apps', '/apps/{appId}/organizations/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .organizations(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdOrganizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['organizations']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdOrganizationsIdMutationOptions<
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

export function getAppsAppIdOrganizationsIdRestoreQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/organizations/{id}/restore',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdOrganizationsIdRestoreQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdOrganizationsIdRestoreQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .organizations(toValue(params2))
        .restore.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdOrganizationsIdRestore<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['organizations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdOrganizationsIdRestoreQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['organizations']>['restore']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdOrganizationsIdRestoreQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .organizations(toValue(params2))
          .restore.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/payments', toValue(params), keyArgs] as const
}

export function getAppsAppIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPaymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPaymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdPaymentsRecipeBookQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/payments/recipe_book', toValue(params)] as const
}

export function getAppsAppIdPaymentsRecipeBookQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPaymentsRecipeBookQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .payments.recipe_book.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPaymentsRecipeBook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPaymentsRecipeBookQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['payments']['recipe_book']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPaymentsRecipeBookQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .payments.recipe_book.get({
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

export function getAppsAppIdPaymentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['payments']>[0]>,
) {
  return ['apps', '/apps/{appId}/payments/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdPaymentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['payments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPaymentsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .payments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['payments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPaymentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPaymentsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .payments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsAppIdPaymentsIdMutationKey() {
  return ['apps', '/apps/{appId}/payments/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdPaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['payments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .payments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['payments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['payments']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['payments']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdPaymentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdPersonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['persons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/persons', toValue(params), keyArgs] as const
}

export function getAppsAppIdPersonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['persons']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPersonsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .persons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPersons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPersonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['persons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPersonsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .persons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdPersonsMutationKey() {
  return ['apps', '/apps/{appId}/persons', 'POST'] as const
}

export function getPostAppsAppIdPersonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['persons']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['persons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPersonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).persons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPersons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['persons']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['persons']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdPersonsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdPersonsBatchMutationKey() {
  return ['apps', '/apps/{appId}/persons/batch', 'POST'] as const
}

export function getPostAppsAppIdPersonsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['persons']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['persons']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPersonsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).persons.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPersonsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['persons']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['persons']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['persons']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdPersonsBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdPersonsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
) {
  return ['apps', '/apps/{appId}/persons/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdPersonsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPersonsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .persons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPersonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPersonsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPersonsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .persons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdPersonsIdMutationKey() {
  return ['apps', '/apps/{appId}/persons/{id}', 'POST'] as const
}

export function getPostAppsAppIdPersonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPersonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .persons(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPersonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdPersonsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdPersonsIdMutationKey() {
  return ['apps', '/apps/{appId}/persons/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdPersonsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPersonsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .persons(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdPersonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdPersonsIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdPersonsIdRestoreQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
) {
  return ['apps', '/apps/{appId}/persons/{id}/restore', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdPersonsIdRestoreQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPersonsIdRestoreQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .persons(toValue(params2))
        .restore.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPersonsIdRestore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['persons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPersonsIdRestoreQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['persons']>['restore']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPersonsIdRestoreQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .persons(toValue(params2))
          .restore.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdPingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/ping', toValue(params)] as const
}

export function getAppsAppIdPingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['ping']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .ping.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['ping']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['ping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .ping.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdProductcategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['productcategory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/productcategory', toValue(params), keyArgs] as const
}

export function getAppsAppIdProductcategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['productcategory']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdProductcategoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productcategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdProductcategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdProductcategoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['productcategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdProductcategoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .productcategory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdProductcategoryMutationKey() {
  return ['apps', '/apps/{appId}/productcategory', 'POST'] as const
}

export function getPostAppsAppIdProductcategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['productcategory']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['productcategory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductcategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).productcategory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductcategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productcategory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['productcategory']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['productcategory']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdProductcategoryMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdProductcategoryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productcategory']>[0]>,
) {
  return ['apps', '/apps/{appId}/productcategory/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdProductcategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productcategory']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdProductcategoryIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productcategory(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdProductcategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productcategory']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdProductcategoryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdProductcategoryIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .productcategory(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdProductcategoryIdMutationKey() {
  return ['apps', '/apps/{appId}/productcategory/{id}', 'POST'] as const
}

export function getPostAppsAppIdProductcategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productcategory']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductcategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productcategory(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductcategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productcategory']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productcategory']>['post']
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
  const mutationDefaults = getPostAppsAppIdProductcategoryIdMutationOptions<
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

export function getDeleteAppsAppIdProductcategoryIdMutationKey() {
  return ['apps', '/apps/{appId}/productcategory/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdProductcategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productcategory']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdProductcategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productcategory(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdProductcategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productcategory']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productcategory']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdProductcategoryIdMutationOptions<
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

export function getAppsAppIdProductsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/products', toValue(params), keyArgs] as const
}

export function getAppsAppIdProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['products']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdProductsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['products']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdProductsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .products.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdProductsMutationKey() {
  return ['apps', '/apps/{appId}/products', 'POST'] as const
}

export function getPostAppsAppIdProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['products']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['products']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['products']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['products']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdProductsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdProductsBatchMutationKey() {
  return ['apps', '/apps/{appId}/products/batch', 'POST'] as const
}

export function getPostAppsAppIdProductsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['products']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['products']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['products']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).products.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['products']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['products']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['products']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['products']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdProductsBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
) {
  return ['apps', '/apps/{appId}/products/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdProductsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .products(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdProductsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .products(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdProductsIdMutationKey() {
  return ['apps', '/apps/{appId}/products/{id}', 'POST'] as const
}

export function getPostAppsAppIdProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .products(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdProductsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdProductsIdMutationKey() {
  return ['apps', '/apps/{appId}/products/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .products(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdProductsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdProductsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/products/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdProductsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .products(toValue(params2))
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['attach']['post']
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
  const mutationDefaults = getPostAppsAppIdProductsIdAttachMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdProductsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/products/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdProductsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdProductsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .products(toValue(params2))
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdProductsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['products']>['attach']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdProductsIdAttachMutationOptions<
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

export function getAppsAppIdProductstocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['productstocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/productstocks', toValue(params), keyArgs] as const
}

export function getAppsAppIdProductstocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['productstocks']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdProductstocksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productstocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdProductstocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdProductstocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['productstocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdProductstocksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .productstocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdProductstocksMutationKey() {
  return ['apps', '/apps/{appId}/productstocks', 'POST'] as const
}

export function getPostAppsAppIdProductstocksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['productstocks']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['productstocks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).productstocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductstocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['productstocks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['productstocks']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['productstocks']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdProductstocksMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdProductstocksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
) {
  return ['apps', '/apps/{appId}/productstocks/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdProductstocksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdProductstocksIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productstocks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdProductstocksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdProductstocksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdProductstocksIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .productstocks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdProductstocksIdMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}', 'POST'] as const
}

export function getPostAppsAppIdProductstocksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productstocks(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductstocksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['post']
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
  const mutationDefaults = getPostAppsAppIdProductstocksIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdProductstocksIdMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdProductstocksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdProductstocksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productstocks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdProductstocksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdProductstocksIdMutationOptions<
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

export function getPostAppsAppIdProductstocksIdDestructMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}/destruct', 'POST'] as const
}

export function getPostAppsAppIdProductstocksIdDestructMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksIdDestructMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productstocks(toValue(params2))
        .destruct.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductstocksIdDestruct<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['destruct']['post']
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
  const mutationDefaults = getPostAppsAppIdProductstocksIdDestructMutationOptions<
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

export function getPostAppsAppIdProductstocksIdRentalBackMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}/rental/back', 'POST'] as const
}

export function getPostAppsAppIdProductstocksIdRentalBackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksIdRentalBackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productstocks(toValue(params2))
        .rental.back.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductstocksIdRentalBack<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps>['productstocks']
                >['rental']['back']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['back']['post']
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
  const mutationDefaults = getPostAppsAppIdProductstocksIdRentalBackMutationOptions<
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

export function getPostAppsAppIdProductstocksIdRentalExitMutationKey() {
  return ['apps', '/apps/{appId}/productstocks/{id}/rental/exit', 'POST'] as const
}

export function getPostAppsAppIdProductstocksIdRentalExitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdProductstocksIdRentalExitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .productstocks(toValue(params2))
        .rental.exit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdProductstocksIdRentalExit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['productstocks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps>['productstocks']
                >['rental']['exit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['productstocks']>['rental']['exit']['post']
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
  const mutationDefaults = getPostAppsAppIdProductstocksIdRentalExitMutationOptions<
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

export function getAppsAppIdPurchasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['purchases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/purchases', toValue(params), keyArgs] as const
}

export function getAppsAppIdPurchasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['purchases']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPurchasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPurchases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPurchasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['purchases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPurchasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .purchases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdPurchasesMutationKey() {
  return ['apps', '/apps/{appId}/purchases', 'POST'] as const
}

export function getPostAppsAppIdPurchasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['purchases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['purchases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).purchases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPurchases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['purchases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['purchases']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdPurchasesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdPurchasesBatchMutationKey() {
  return ['apps', '/apps/{appId}/purchases/batch', 'POST'] as const
}

export function getPostAppsAppIdPurchasesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).purchases.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPurchasesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdPurchasesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdPurchasesBatchMutationKey() {
  return ['apps', '/apps/{appId}/purchases/batch', 'DELETE'] as const
}

export function getDeleteAppsAppIdPurchasesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPurchasesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdPurchasesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['batch']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['purchases']['batch']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdPurchasesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdPurchasesDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['purchases']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/purchases/download', toValue(params), keyArgs] as const
}

export function getAppsAppIdPurchasesDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['purchases']['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPurchasesDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPurchasesDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPurchasesDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['purchases']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPurchasesDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .purchases.download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdPurchasesStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['purchases']['statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/purchases/statistics', toValue(params), keyArgs] as const
}

export function getAppsAppIdPurchasesStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['purchases']['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPurchasesStatisticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases.statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPurchasesStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['purchases']['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPurchasesStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['purchases']['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPurchasesStatisticsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .purchases.statistics.get({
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

export function getAppsAppIdPurchasesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return ['apps', '/apps/{appId}/purchases/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdPurchasesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPurchasesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPurchasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPurchasesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPurchasesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .purchases(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdPurchasesIdMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}', 'POST'] as const
}

export function getPostAppsAppIdPurchasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPurchasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdPurchasesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdPurchasesIdMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdPurchasesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPurchasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdPurchasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdPurchasesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdPurchasesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdPurchasesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPurchasesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['post']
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
  const mutationDefaults = getPostAppsAppIdPurchasesIdAttachMutationOptions<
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

export function getDeleteAppsAppIdPurchasesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdPurchasesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPurchasesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdPurchasesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['attach']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdPurchasesIdAttachMutationOptions<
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

export function getAppsAppIdPurchasesIdOriginalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/purchases/{id}/original',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdPurchasesIdOriginalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPurchasesIdOriginalQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .original.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPurchasesIdOriginal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPurchasesIdOriginalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['purchases']>['original']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPurchasesIdOriginalQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .purchases(toValue(params2))
          .original.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdPurchasesIdPreviewJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/purchases/{id}/preview.jpg',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdPurchasesIdPreviewJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPurchasesIdPreviewJpgQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        ['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPurchasesIdPreviewJpg<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPurchasesIdPreviewJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['purchases']>['preview.jpg']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPurchasesIdPreviewJpgQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .purchases(toValue(params2))
          ['preview.jpg'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdPurchasesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/tag', 'POST'] as const
}

export function getPostAppsAppIdPurchasesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPurchasesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['post']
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
  const mutationDefaults = getPostAppsAppIdPurchasesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdPurchasesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/tag', 'DELETE'] as const
}

export function getDeleteAppsAppIdPurchasesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdPurchasesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .tag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdPurchasesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['tag']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdPurchasesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdPurchasesIdThumbnailJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/purchases/{id}/thumbnail.jpg',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdPurchasesIdThumbnailJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdPurchasesIdThumbnailJpgQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        ['thumbnail.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdPurchasesIdThumbnailJpg<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdPurchasesIdThumbnailJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['purchases']>['thumbnail.jpg']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdPurchasesIdThumbnailJpgQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .purchases(toValue(params2))
          ['thumbnail.jpg'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdPurchasesIdUpdatestatusMutationKey() {
  return ['apps', '/apps/{appId}/purchases/{id}/updatestatus', 'POST'] as const
}

export function getPostAppsAppIdPurchasesIdUpdatestatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdPurchasesIdUpdatestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .purchases(toValue(params2))
        .updatestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdPurchasesIdUpdatestatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['purchases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['purchases']>['updatestatus']['post']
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
  const mutationDefaults = getPostAppsAppIdPurchasesIdUpdatestatusMutationOptions<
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

export function getAppsAppIdQuotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes', toValue(params), keyArgs] as const
}

export function getAppsAppIdQuotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQuotesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdQuotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['quotes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQuotesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .quotes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdQuotesMutationKey() {
  return ['apps', '/apps/{appId}/quotes', 'POST'] as const
}

export function getPostAppsAppIdQuotesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['quotes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['quotes']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdQuotesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdQuotesBatchMutationKey() {
  return ['apps', '/apps/{appId}/quotes/batch', 'POST'] as const
}

export function getPostAppsAppIdQuotesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).quotes.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdQuotesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdQuotesBatchMutationKey() {
  return ['apps', '/apps/{appId}/quotes/batch', 'DELETE'] as const
}

export function getDeleteAppsAppIdQuotesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdQuotesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).quotes.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdQuotesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['batch']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['quotes']['batch']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdQuotesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdQuotesDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['quotes']['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes/download', toValue(params), keyArgs] as const
}

export function getAppsAppIdQuotesDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['quotes']['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQuotesDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes.download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdQuotesDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQuotesDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['quotes']['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQuotesDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .quotes.download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdQuotesFreshMutationKey() {
  return ['apps', '/apps/{appId}/quotes/fresh', 'POST'] as const
}

export function getPostAppsAppIdQuotesFreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['fresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['fresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['fresh']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['quotes']['fresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesFreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).quotes.fresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesFresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['fresh']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['fresh']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['fresh']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['quotes']['fresh']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdQuotesFreshMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdQuotesInvoiceMutationKey() {
  return ['apps', '/apps/{appId}/quotes/invoice', 'POST'] as const
}

export function getPostAppsAppIdQuotesInvoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['invoice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['invoice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['quotes']['invoice']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['quotes']['invoice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).quotes.invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesInvoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['invoice']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['invoice']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['quotes']['invoice']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['quotes']['invoice']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdQuotesInvoiceMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdQuotesNextnumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes/nextnumber', toValue(params), keyArgs] as const
}

export function getAppsAppIdQuotesNextnumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQuotesNextnumberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes.nextnumber.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdQuotesNextnumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQuotesNextnumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['quotes']['nextnumber']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQuotesNextnumberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .quotes.nextnumber.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdQuotesStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['statistics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/quotes/statistics', toValue(params), keyArgs] as const
}

export function getAppsAppIdQuotesStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['quotes']['statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQuotesStatisticsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes.statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdQuotesStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['quotes']['statistics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQuotesStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['quotes']['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQuotesStatisticsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .quotes.statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdQuotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return ['apps', '/apps/{appId}/quotes/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdQuotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQuotesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdQuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQuotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQuotesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .quotes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdQuotesIdMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdQuotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdQuotesIdMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdQuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdQuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdQuotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdQuotesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['post']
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
  const mutationDefaults = getPostAppsAppIdQuotesIdAttachMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdQuotesIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdQuotesIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdQuotesIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdQuotesIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['attach']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdQuotesIdAttachMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdQuotesIdDownpaymentMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/downpayment', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdDownpaymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdDownpaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .downpayment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesIdDownpayment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['downpayment']['post']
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
  const mutationDefaults = getPostAppsAppIdQuotesIdDownpaymentMutationOptions<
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

export function getPostAppsAppIdQuotesIdDuplicateMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/duplicate', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdDuplicateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesIdDuplicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['duplicate']['post']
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
  const mutationDefaults = getPostAppsAppIdQuotesIdDuplicateMutationOptions<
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

export function getPostAppsAppIdQuotesIdFinalizeMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/finalize', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdFinalizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .finalize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesIdFinalize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['finalize']['post']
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
  const mutationDefaults = getPostAppsAppIdQuotesIdFinalizeMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdQuotesIdInvoiceMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/invoice', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesIdInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['invoice']['post']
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
  const mutationDefaults = getPostAppsAppIdQuotesIdInvoiceMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdQuotesIdPdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/quotes/{id}/pdf',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdQuotesIdPdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQuotesIdPdfQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdQuotesIdPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQuotesIdPdfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdQuotesIdPdfQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .quotes(toValue(params2))
          .pdf.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdQuotesIdPreviewJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/quotes/{id}/preview.jpg',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdQuotesIdPreviewJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdQuotesIdPreviewJpgQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        ['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdQuotesIdPreviewJpg<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQuotesIdPreviewJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['quotes']>['preview.jpg']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdQuotesIdPreviewJpgQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .quotes(toValue(params2))
          ['preview.jpg'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdQuotesIdSituationInvoiceMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/situation_invoice', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdSituationInvoiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdSituationInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .situation_invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesIdSituationInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['situation_invoice']['post']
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
  const mutationDefaults = getPostAppsAppIdQuotesIdSituationInvoiceMutationOptions<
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

export function getPostAppsAppIdQuotesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/tag', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['post']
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
  const mutationDefaults = getPostAppsAppIdQuotesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdQuotesIdTagMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/tag', 'DELETE'] as const
}

export function getDeleteAppsAppIdQuotesIdTagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdQuotesIdTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .tag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdQuotesIdTag<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['tag']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdQuotesIdTagMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdQuotesIdUpdatestatusMutationKey() {
  return ['apps', '/apps/{appId}/quotes/{id}/updatestatus', 'POST'] as const
}

export function getPostAppsAppIdQuotesIdUpdatestatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdQuotesIdUpdatestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .updatestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdQuotesIdUpdatestatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['quotes']>['updatestatus']['post']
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
  const mutationDefaults = getPostAppsAppIdQuotesIdUpdatestatusMutationOptions<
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

export function getAppsAppIdQuotesIdYousignPreviewJpgQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/quotes/{id}/yousign/preview.jpg',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdQuotesIdYousignPreviewJpgQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAppsAppIdQuotesIdYousignPreviewJpgQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .quotes(toValue(params2))
        .yousign['preview.jpg'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdQuotesIdYousignPreviewJpg<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['quotes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps>['quotes']
                >['yousign']['preview.jpg']['get']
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
                  ReturnType<typeof client.apps>['quotes']
                >['yousign']['preview.jpg']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdQuotesIdYousignPreviewJpgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['quotes']>['yousign']['preview.jpg']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdQuotesIdYousignPreviewJpgQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .quotes(toValue(params2))
          .yousign['preview.jpg'].get({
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

export function getPostAppsAppIdReconcileMutationKey() {
  return ['apps', '/apps/{appId}/reconcile', 'POST'] as const
}

export function getPostAppsAppIdReconcileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['reconcile']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['reconcile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdReconcileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).reconcile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdReconcile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['reconcile']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['reconcile']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdReconcileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppsAppIdReconcileMutationKey() {
  return ['apps', '/apps/{appId}/reconcile', 'DELETE'] as const
}

export function getDeleteAppsAppIdReconcileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['reconcile']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['reconcile']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdReconcileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).reconcile.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdReconcile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['reconcile']['delete']>[0]
            options: Parameters<ReturnType<typeof client.apps>['reconcile']['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdReconcileMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdReconcileBatchMutationKey() {
  return ['apps', '/apps/{appId}/reconcile/batch', 'POST'] as const
}

export function getPostAppsAppIdReconcileBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['reconcile']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['reconcile']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdReconcileBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).reconcile.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdReconcileBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['reconcile']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['reconcile']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['reconcile']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdReconcileBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdRecurringinvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/recurringinvoices', toValue(params), keyArgs] as const
}

export function getAppsAppIdRecurringinvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdRecurringinvoicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdRecurringinvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdRecurringinvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdRecurringinvoicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .recurringinvoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdRecurringinvoicesMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices', 'POST'] as const
}

export function getPostAppsAppIdRecurringinvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRecurringinvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdRecurringinvoices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdRecurringinvoicesMutationOptions<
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

export function getPostAppsAppIdRecurringinvoicesBatchMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices/batch', 'POST'] as const
}

export function getPostAppsAppIdRecurringinvoicesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRecurringinvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdRecurringinvoicesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['recurringinvoices']['batch']['post']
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
  const mutationDefaults = getPostAppsAppIdRecurringinvoicesBatchMutationOptions<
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

export function getDeleteAppsAppIdRecurringinvoicesBatchMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices/batch', 'DELETE'] as const
}

export function getDeleteAppsAppIdRecurringinvoicesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdRecurringinvoicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdRecurringinvoicesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['recurringinvoices']['batch']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdRecurringinvoicesBatchMutationOptions<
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

export function getAppsAppIdRecurringinvoicesPeriodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/recurringinvoices/periods', toValue(params), keyArgs] as const
}

export function getAppsAppIdRecurringinvoicesPeriodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdRecurringinvoicesPeriodsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices.periods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdRecurringinvoicesPeriods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdRecurringinvoicesPeriodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['recurringinvoices']['periods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdRecurringinvoicesPeriodsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .recurringinvoices.periods.get({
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

export function getAppsAppIdRecurringinvoicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/recurringinvoices/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdRecurringinvoicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdRecurringinvoicesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdRecurringinvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdRecurringinvoicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdRecurringinvoicesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .recurringinvoices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdRecurringinvoicesIdMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices/{id}', 'POST'] as const
}

export function getPostAppsAppIdRecurringinvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRecurringinvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdRecurringinvoicesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['post']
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
  const mutationDefaults = getPostAppsAppIdRecurringinvoicesIdMutationOptions<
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

export function getDeleteAppsAppIdRecurringinvoicesIdMutationKey() {
  return ['apps', '/apps/{appId}/recurringinvoices/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdRecurringinvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdRecurringinvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdRecurringinvoicesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdRecurringinvoicesIdMutationOptions<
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

export function getAppsAppIdRecurringinvoicesIdPlanQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/recurringinvoices/{id}/plan',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdRecurringinvoicesIdPlanQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdRecurringinvoicesIdPlanQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .recurringinvoices(toValue(params2))
        .plan.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdRecurringinvoicesIdPlan<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['recurringinvoices']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdRecurringinvoicesIdPlanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.apps>['recurringinvoices']>['plan']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdRecurringinvoicesIdPlanQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .recurringinvoices(toValue(params2))
          .plan.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdRelationshipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['relationships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/relationships', toValue(params), keyArgs] as const
}

export function getAppsAppIdRelationshipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['relationships']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdRelationshipsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .relationships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdRelationships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['relationships']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdRelationshipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['relationships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdRelationshipsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .relationships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdRelationshipsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
) {
  return ['apps', '/apps/{appId}/relationships/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdRelationshipsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdRelationshipsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .relationships(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdRelationshipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdRelationshipsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['relationships']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdRelationshipsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .relationships(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdRelationshipsIdMutationKey() {
  return ['apps', '/apps/{appId}/relationships/{id}', 'POST'] as const
}

export function getPostAppsAppIdRelationshipsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRelationshipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .relationships(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdRelationshipsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['post']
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
  const mutationDefaults = getPostAppsAppIdRelationshipsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdRelationshipsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/relationships/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdRelationshipsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRelationshipsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .relationships(toValue(params2))
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdRelationshipsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['post']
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
  const mutationDefaults = getPostAppsAppIdRelationshipsIdAttachMutationOptions<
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

export function getDeleteAppsAppIdRelationshipsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/relationships/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdRelationshipsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdRelationshipsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .relationships(toValue(params2))
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdRelationshipsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['relationships']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['relationships']>['attach']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdRelationshipsIdAttachMutationOptions<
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

export function getPostAppsAppIdResetMutationKey() {
  return ['apps', '/apps/{appId}/reset', 'POST'] as const
}

export function getPostAppsAppIdResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['reset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['reset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['reset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['reset']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdResetMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsAppIdRulesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/rules/', toValue(params), keyArgs] as const
}

export function getAppsAppIdRulesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['rules']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdRulesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdRulesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdRulesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdRulesIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .rules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdRulesIndexMutationKey() {
  return ['apps', '/apps/{appId}/rules/', 'POST'] as const
}

export function getPostAppsAppIdRulesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['rules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRulesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdRulesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['rules']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['rules']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdRulesIndexMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdRulesExecuteOnMutationKey() {
  return ['apps', '/apps/{appId}/rules/execute_on', 'POST'] as const
}

export function getPostAppsAppIdRulesExecuteOnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['execute_on']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['execute_on']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['rules']['execute_on']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['rules']['execute_on']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRulesExecuteOnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .rules.execute_on.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdRulesExecuteOn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['execute_on']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['rules']['execute_on']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['rules']['execute_on']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['rules']['execute_on']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdRulesExecuteOnMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdRulesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['rules']>[0]>,
) {
  return ['apps', '/apps/{appId}/rules/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdRulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['rules']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdRulesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .rules(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['rules']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdRulesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdRulesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .rules(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdRulesIdMutationKey() {
  return ['apps', '/apps/{appId}/rules/{id}', 'POST'] as const
}

export function getPostAppsAppIdRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['rules']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .rules(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdRulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdRulesIdMutationKey() {
  return ['apps', '/apps/{appId}/rules/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['rules']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .rules(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['rules']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppIdRulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdSalesdocumentmodelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/salesdocumentmodels', toValue(params), keyArgs] as const
}

export function getAppsAppIdSalesdocumentmodelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSalesdocumentmodelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .salesdocumentmodels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSalesdocumentmodels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSalesdocumentmodelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSalesdocumentmodelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .salesdocumentmodels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdSalesdocumentmodelsMutationKey() {
  return ['apps', '/apps/{appId}/salesdocumentmodels', 'POST'] as const
}

export function getPostAppsAppIdSalesdocumentmodelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSalesdocumentmodelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .salesdocumentmodels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSalesdocumentmodels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdSalesdocumentmodelsMutationOptions<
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

export function getAppsAppIdSalesdocumentmodelsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0]>,
) {
  return [
    'apps',
    '/apps/{appId}/salesdocumentmodels/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppIdSalesdocumentmodelsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSalesdocumentmodelsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .salesdocumentmodels(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSalesdocumentmodelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSalesdocumentmodelsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSalesdocumentmodelsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .salesdocumentmodels(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdSalesdocumentmodelsIdMutationKey() {
  return ['apps', '/apps/{appId}/salesdocumentmodels/{id}', 'POST'] as const
}

export function getPostAppsAppIdSalesdocumentmodelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSalesdocumentmodelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .salesdocumentmodels(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSalesdocumentmodelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['post']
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
  const mutationDefaults = getPostAppsAppIdSalesdocumentmodelsIdMutationOptions<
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

export function getDeleteAppsAppIdSalesdocumentmodelsIdMutationKey() {
  return ['apps', '/apps/{appId}/salesdocumentmodels/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdSalesdocumentmodelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdSalesdocumentmodelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .salesdocumentmodels(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdSalesdocumentmodelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['salesdocumentmodels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['salesdocumentmodels']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdSalesdocumentmodelsIdMutationOptions<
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

export function getAppsAppIdSepamandatesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['sepamandates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/sepamandates/', toValue(params), keyArgs] as const
}

export function getAppsAppIdSepamandatesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['sepamandates']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSepamandatesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .sepamandates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSepamandatesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSepamandatesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['sepamandates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSepamandatesIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .sepamandates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdSepamandatesIndexMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/', 'POST'] as const
}

export function getPostAppsAppIdSepamandatesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['sepamandates']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['sepamandates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSepamandatesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).sepamandates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSepamandatesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['sepamandates']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['sepamandates']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdSepamandatesIndexMutationOptions<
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

export function getAppsAppIdSepamandatesCredittransferQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/sepamandates/credittransfer', toValue(params), keyArgs] as const
}

export function getAppsAppIdSepamandatesCredittransferQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSepamandatesCredittransferQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .sepamandates.credittransfer.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSepamandatesCredittransfer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSepamandatesCredittransferQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdSepamandatesCredittransferQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .sepamandates.credittransfer.get({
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

export function getPostAppsAppIdSepamandatesCredittransferMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/credittransfer', 'POST'] as const
}

export function getPostAppsAppIdSepamandatesCredittransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSepamandatesCredittransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .sepamandates.credittransfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSepamandatesCredittransfer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['sepamandates']['credittransfer']['post']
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
  const mutationDefaults = getPostAppsAppIdSepamandatesCredittransferMutationOptions<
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

export function getAppsAppIdSepamandatesDirectdebitQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/sepamandates/directdebit', toValue(params), keyArgs] as const
}

export function getAppsAppIdSepamandatesDirectdebitQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSepamandatesDirectdebitQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .sepamandates.directdebit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSepamandatesDirectdebit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSepamandatesDirectdebitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSepamandatesDirectdebitQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .sepamandates.directdebit.get({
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

export function getPostAppsAppIdSepamandatesDirectdebitMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/directdebit', 'POST'] as const
}

export function getPostAppsAppIdSepamandatesDirectdebitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSepamandatesDirectdebitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .sepamandates.directdebit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSepamandatesDirectdebit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['sepamandates']['directdebit']['post']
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
  const mutationDefaults = getPostAppsAppIdSepamandatesDirectdebitMutationOptions<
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

export function getAppsAppIdSepamandatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['sepamandates']>[0]>,
) {
  return ['apps', '/apps/{appId}/sepamandates/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdSepamandatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['sepamandates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSepamandatesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .sepamandates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSepamandatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['sepamandates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSepamandatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSepamandatesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .sepamandates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdSepamandatesIdMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/{id}', 'POST'] as const
}

export function getPostAppsAppIdSepamandatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['sepamandates']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSepamandatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .sepamandates(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSepamandatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['sepamandates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']>['post']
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
  const mutationDefaults = getPostAppsAppIdSepamandatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdSepamandatesIdMutationKey() {
  return ['apps', '/apps/{appId}/sepamandates/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdSepamandatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['sepamandates']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdSepamandatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .sepamandates(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdSepamandatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['sepamandates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['sepamandates']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdSepamandatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdServicesStripeWebhookQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/services/stripe/webhook', toValue(params)] as const
}

export function getAppsAppIdServicesStripeWebhookQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdServicesStripeWebhookQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .services.stripe.webhook.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdServicesStripeWebhook<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdServicesStripeWebhookQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['services']['stripe']['webhook']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdServicesStripeWebhookQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .services.stripe.webhook.get({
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

export function getPostAppsAppIdServicesStripeWebhookMutationKey() {
  return ['apps', '/apps/{appId}/services/stripe/webhook', 'POST'] as const
}

export function getPostAppsAppIdServicesStripeWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdServicesStripeWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .services.stripe.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdServicesStripeWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['services']['stripe']['webhook']['post']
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
  const mutationDefaults = getPostAppsAppIdServicesStripeWebhookMutationOptions<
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

export function getPostAppsAppIdServicesYousignWebhookMutationKey() {
  return ['apps', '/apps/{appId}/services/yousign/webhook', 'POST'] as const
}

export function getPostAppsAppIdServicesYousignWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdServicesYousignWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .services.yousign.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdServicesYousignWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['services']['yousign']['webhook']['post']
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
  const mutationDefaults = getPostAppsAppIdServicesYousignWebhookMutationOptions<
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

export function getAppsAppIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/settings', toValue(params), keyArgs] as const
}

export function getAppsAppIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdSettingsMutationKey() {
  return ['apps', '/apps/{appId}/settings', 'POST'] as const
}

export function getPostAppsAppIdSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['settings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['settings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['settings']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdSettingsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdSignatureMutationKey() {
  return ['apps', '/apps/{appId}/signature', 'POST'] as const
}

export function getPostAppsAppIdSignatureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['signature']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['signature']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['signature']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['signature']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSignatureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).signature.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSignature<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['signature']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['signature']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['signature']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['signature']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdSignatureMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsAppIdStatisticsChartsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['statistics']['charts']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/statistics/charts/{type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdStatisticsChartsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['statistics']['charts']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdStatisticsChartsTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .statistics.charts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdStatisticsChartsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['statistics']['charts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdStatisticsChartsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['statistics']['charts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdStatisticsChartsTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .statistics.charts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdStatisticsTimetablePurchasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/statistics/timetable/purchases', toValue(params), keyArgs] as const
}

export function getAppsAppIdStatisticsTimetablePurchasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdStatisticsTimetablePurchasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .statistics.timetable.purchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdStatisticsTimetablePurchases<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdStatisticsTimetablePurchasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apps>['statistics']['timetable']['purchases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdStatisticsTimetablePurchasesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .statistics.timetable.purchases.get({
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

export function getAppsAppIdStatisticsTimetableSalesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/statistics/timetable/sales', toValue(params), keyArgs] as const
}

export function getAppsAppIdStatisticsTimetableSalesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdStatisticsTimetableSalesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .statistics.timetable.sales.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdStatisticsTimetableSales<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdStatisticsTimetableSalesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apps>['statistics']['timetable']['sales']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdStatisticsTimetableSalesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .statistics.timetable.sales.get({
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

export function getAppsAppIdStatisticsVatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['statistics']['vat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/statistics/vat', toValue(params), keyArgs] as const
}

export function getAppsAppIdStatisticsVatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['statistics']['vat']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdStatisticsVatQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .statistics.vat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdStatisticsVat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['statistics']['vat']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdStatisticsVatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['statistics']['vat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdStatisticsVatQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .statistics.vat.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdSubscriptionAnchordateMutationKey() {
  return ['apps', '/apps/{appId}/subscription/anchordate', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionAnchordateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionAnchordateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.anchordate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSubscriptionAnchordate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['subscription']['anchordate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['subscription']['anchordate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['subscription']['anchordate']['post']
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
  const mutationDefaults = getPostAppsAppIdSubscriptionAnchordateMutationOptions<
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

export function getAppsAppIdSubscriptionCheckoutAddSourceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/subscription/checkout_add_source', toValue(params)] as const
}

export function getAppsAppIdSubscriptionCheckoutAddSourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSubscriptionCheckoutAddSourceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.checkout_add_source.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSubscriptionCheckoutAddSource<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSubscriptionCheckoutAddSourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apps>['subscription']['checkout_add_source']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSubscriptionCheckoutAddSourceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .subscription.checkout_add_source.get({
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

export function getPostAppsAppIdSubscriptionCouponMutationKey() {
  return ['apps', '/apps/{appId}/subscription/coupon', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionCouponMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['coupon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['coupon']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['coupon']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['subscription']['coupon']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionCouponMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.coupon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSubscriptionCoupon<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['coupon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['coupon']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['coupon']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['subscription']['coupon']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdSubscriptionCouponMutationOptions<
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

export function getPostAppsAppIdSubscriptionExtendTrialMutationKey() {
  return ['apps', '/apps/{appId}/subscription/extend_trial', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionExtendTrialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apps>['subscription']['extend_trial']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionExtendTrialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.extend_trial.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSubscriptionExtendTrial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['subscription']['extend_trial']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['subscription']['extend_trial']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['subscription']['extend_trial']['post']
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
  const mutationDefaults = getPostAppsAppIdSubscriptionExtendTrialMutationOptions<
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

export function getPostAppsAppIdSubscriptionExtraStripePlanMutationKey() {
  return ['apps', '/apps/{appId}/subscription/extra/{stripe_plan}', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionExtraStripePlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['extra']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionExtraStripePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.extra(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSubscriptionExtraStripePlan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['extra']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['subscription']['extra']>['post']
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
  const mutationDefaults = getPostAppsAppIdSubscriptionExtraStripePlanMutationOptions<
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

export function getPostAppsAppIdSubscriptionPayAllMutationKey() {
  return ['apps', '/apps/{appId}/subscription/pay_all', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionPayAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionPayAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.pay_all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSubscriptionPayAll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['pay_all']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['subscription']['pay_all']['post']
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
  const mutationDefaults = getPostAppsAppIdSubscriptionPayAllMutationOptions<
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

export function getAppsAppIdSubscriptionPlanQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/subscription/plan', toValue(params)] as const
}

export function getAppsAppIdSubscriptionPlanQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSubscriptionPlanQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.plan.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSubscriptionPlan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSubscriptionPlanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSubscriptionPlanQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .subscription.plan.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsAppIdSubscriptionPlanMutationKey() {
  return ['apps', '/apps/{appId}/subscription/plan', 'DELETE'] as const
}

export function getDeleteAppsAppIdSubscriptionPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdSubscriptionPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.plan.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdSubscriptionPlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plan']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['plan']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['subscription']['plan']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdSubscriptionPlanMutationOptions<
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

export function getAppsAppIdSubscriptionPlansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/subscription/plans', toValue(params)] as const
}

export function getAppsAppIdSubscriptionPlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['subscription']['plans']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdSubscriptionPlansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSubscriptionPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSubscriptionPlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['subscription']['plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdSubscriptionPlansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .subscription.plans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdSubscriptionPlansStripePlanQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/subscription/plans/{stripe_plan}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdSubscriptionPlansStripePlanQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAppsAppIdSubscriptionPlansStripePlanQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.plans(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSubscriptionPlansStripePlan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSubscriptionPlansStripePlanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdSubscriptionPlansStripePlanQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .subscription.plans(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdSubscriptionPlansStripePlanMutationKey() {
  return ['apps', '/apps/{appId}/subscription/plans/{stripe_plan}', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionPlansStripePlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionPlansStripePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.plans(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSubscriptionPlansStripePlan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['post']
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
  const mutationDefaults = getPostAppsAppIdSubscriptionPlansStripePlanMutationOptions<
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

export function getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{appId}/subscription/plans/{stripe_plan}/checkout',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.plans(toValue(params2))
        .checkout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdSubscriptionPlansStripePlanCheckout<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['subscription']['plans']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps>['subscription']['plans']
                >['checkout']['get']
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
                  ReturnType<typeof client.apps>['subscription']['plans']
                >['checkout']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['subscription']['plans']>['checkout']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppIdSubscriptionPlansStripePlanCheckoutQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .subscription.plans(toValue(params2))
          .checkout.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdSubscriptionSourceMutationKey() {
  return ['apps', '/apps/{appId}/subscription/source', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionSourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['source']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['subscription']['source']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.source.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSubscriptionSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['source']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['subscription']['source']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdSubscriptionSourceMutationOptions<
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

export function getDeleteAppsAppIdSubscriptionSourceMutationKey() {
  return ['apps', '/apps/{appId}/subscription/source', 'DELETE'] as const
}

export function getDeleteAppsAppIdSubscriptionSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['source']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['subscription']['source']['delete']>[0]
      options: Parameters<ReturnType<typeof client.apps>['subscription']['source']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdSubscriptionSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.source.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdSubscriptionSource<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['source']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['subscription']['source']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['subscription']['source']['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.apps>['subscription']['source']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdSubscriptionSourceMutationOptions<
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

export function getPostAppsAppIdSubscriptionSourceDefaultMutationKey() {
  return ['apps', '/apps/{appId}/subscription/source/default', 'POST'] as const
}

export function getPostAppsAppIdSubscriptionSourceDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['source']['default']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apps>['subscription']['source']['default']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.apps>['subscription']['source']['default']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.apps>['subscription']['source']['default']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdSubscriptionSourceDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .subscription.source.default.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdSubscriptionSourceDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['subscription']['source']['default']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.apps>['subscription']['source']['default']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['subscription']['source']['default']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.apps>['subscription']['source']['default']['post']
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
  const mutationDefaults = getPostAppsAppIdSubscriptionSourceDefaultMutationOptions<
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

export function getAppsAppIdTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/tags', toValue(params), keyArgs] as const
}

export function getAppsAppIdTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdTagsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdTagsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/templates', toValue(params)] as const
}

export function getAppsAppIdTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdTemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdTemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdTemplatesMutationKey() {
  return ['apps', '/apps/{appId}/templates', 'POST'] as const
}

export function getPostAppsAppIdTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['templates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['templates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['templates']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdTemplatesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppsAppIdTemplatesBatchMutationKey() {
  return ['apps', '/apps/{appId}/templates/batch', 'POST'] as const
}

export function getPostAppsAppIdTemplatesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['templates']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['templates']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTemplatesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).templates.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdTemplatesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['templates']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['templates']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdTemplatesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdTemplatesDefaultQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{appId}/templates/default', toValue(params)] as const
}

export function getAppsAppIdTemplatesDefaultQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['templates']['default']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdTemplatesDefaultQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .templates.default.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdTemplatesDefault<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['templates']['default']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdTemplatesDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['templates']['default']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdTemplatesDefaultQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .templates.default.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppIdTemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['templates']>[0]>,
) {
  return ['apps', '/apps/{appId}/templates/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['templates']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdTemplatesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .templates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['templates']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdTemplatesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .templates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdTemplatesIdMutationKey() {
  return ['apps', '/apps/{appId}/templates/{id}', 'POST'] as const
}

export function getPostAppsAppIdTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['templates']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .templates(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['templates']>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdTemplatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdTransactionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/transactions/', toValue(params), keyArgs] as const
}

export function getAppsAppIdTransactionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdTransactionsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdTransactionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdTransactionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdTransactionsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdTransactionsIndexMutationKey() {
  return ['apps', '/apps/{appId}/transactions/', 'POST'] as const
}

export function getPostAppsAppIdTransactionsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['transactions']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['transactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTransactionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdTransactionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['transactions']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['transactions']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdTransactionsIndexMutationOptions<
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

export function getPostAppsAppIdTransactionsBatchMutationKey() {
  return ['apps', '/apps/{appId}/transactions/batch', 'POST'] as const
}

export function getPostAppsAppIdTransactionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['transactions']['batch']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['transactions']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTransactionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .transactions.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdTransactionsBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['transactions']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['transactions']['batch']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['transactions']['batch']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdTransactionsBatchMutationOptions<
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

export function getAppsAppIdTransactionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
) {
  return ['apps', '/apps/{appId}/transactions/{id}', toValue(params), toValue(params2)] as const
}

export function getAppsAppIdTransactionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdTransactionsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .transactions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdTransactionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdTransactionsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdTransactionsIdMutationKey() {
  return ['apps', '/apps/{appId}/transactions/{id}', 'POST'] as const
}

export function getPostAppsAppIdTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .transactions(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdTransactionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['post']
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
  const mutationDefaults = getPostAppsAppIdTransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAppsAppIdTransactionsIdMutationKey() {
  return ['apps', '/apps/{appId}/transactions/{id}', 'DELETE'] as const
}

export function getDeleteAppsAppIdTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .transactions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdTransactionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['delete']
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
  const mutationDefaults = getDeleteAppsAppIdTransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAppsAppIdTransactionsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/transactions/{id}/attach', 'POST'] as const
}

export function getPostAppsAppIdTransactionsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdTransactionsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .transactions(toValue(params2))
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdTransactionsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['post']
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
  const mutationDefaults = getPostAppsAppIdTransactionsIdAttachMutationOptions<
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

export function getDeleteAppsAppIdTransactionsIdAttachMutationKey() {
  return ['apps', '/apps/{appId}/transactions/{id}/attach', 'DELETE'] as const
}

export function getDeleteAppsAppIdTransactionsIdAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppIdTransactionsIdAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .transactions(toValue(params2))
        .attach.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppIdTransactionsIdAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['transactions']>['attach']['delete']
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
  const mutationDefaults = getDeleteAppsAppIdTransactionsIdAttachMutationOptions<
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

export function getPostAppsAppIdUrssafAuthMutationKey() {
  return ['apps', '/apps/{appId}/urssaf/auth', 'POST'] as const
}

export function getPostAppsAppIdUrssafAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['auth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['auth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['urssaf']['auth']['post']>[0]
      options: Parameters<ReturnType<typeof client.apps>['urssaf']['auth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdUrssafAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).urssaf.auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdUrssafAuth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['auth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['auth']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['urssaf']['auth']['post']>[0]
            options: Parameters<ReturnType<typeof client.apps>['urssaf']['auth']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdUrssafAuthMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdUrssafPaymentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/urssaf/payment', toValue(params), keyArgs] as const
}

export function getAppsAppIdUrssafPaymentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdUrssafPaymentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .urssaf.payment.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdUrssafPayment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdUrssafPaymentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdUrssafPaymentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .urssaf.payment.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdUrssafPaymentMutationKey() {
  return ['apps', '/apps/{appId}/urssaf/payment', 'POST'] as const
}

export function getPostAppsAppIdUrssafPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdUrssafPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(toValue(params)).urssaf.payment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdUrssafPayment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['payment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['urssaf']['payment']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppIdUrssafPaymentMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppIdUrssafPreviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['urssaf']['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{appId}/urssaf/preview', toValue(params), keyArgs] as const
}

export function getAppsAppIdUrssafPreviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: Parameters<ReturnType<typeof client.apps>['urssaf']['preview']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppIdUrssafPreviewQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .urssaf.preview.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppIdUrssafPreview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppIdUrssafPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps>['urssaf']['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppIdUrssafPreviewQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .urssaf.preview.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAppsAppIdUrssafRegisterCustomerMutationKey() {
  return ['apps', '/apps/{appId}/urssaf/register_customer', 'POST'] as const
}

export function getPostAppsAppIdUrssafRegisterCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppIdUrssafRegisterCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(toValue(params))
        .urssaf.register_customer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppIdUrssafRegisterCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps>['urssaf']['register_customer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.apps>['urssaf']['register_customer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.apps>['urssaf']['register_customer']['post']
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
  const mutationDefaults = getPostAppsAppIdUrssafRegisterCustomerMutationOptions<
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

export function getPostChangepasswordMutationKey() {
  return ['changepassword', '/changepassword', 'POST'] as const
}

export function getPostChangepasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.changepassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.changepassword.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.changepassword.post>[0]
      options: Parameters<typeof client.changepassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangepasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changepassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangepassword<
  TError = Exclude<Awaited<ReturnType<typeof client.changepassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changepassword.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.changepassword.post>[0]
            options: Parameters<typeof client.changepassword.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChangepasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.login.post>[0]
      options: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.login.post>[0]
            options: Parameters<typeof client.login.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLogoutMutationKey() {
  return ['logout', '/logout', 'POST'] as const
}

export function getPostLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.logout.post>[0]
      options?: Parameters<typeof client.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.logout.post>[0]
            options?: Parameters<typeof client.logout.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getPostMeMutationKey() {
  return ['me', '/me', 'POST'] as const
}

export function getPostMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
    TError,
    { body?: Parameters<typeof client.me.post>[0]; options?: Parameters<typeof client.me.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.me.post>[0]
            options?: Parameters<typeof client.me.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions(options?: Parameters<typeof client.ping.get>[0]) {
  return {
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          ReturnType<typeof getPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ping.get({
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

export function getRefreshQueryKey() {
  return ['refresh', '/refresh'] as const
}

export function getRefreshQueryOptions(options?: Parameters<typeof client.refresh.get>[0]) {
  return {
    queryKey: getRefreshQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.refresh.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRefresh<
  TData = Extract<Awaited<ReturnType<typeof client.refresh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.refresh.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.refresh.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.refresh.get>>, { error: null }>['data'],
          ReturnType<typeof getRefreshQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.refresh.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRefreshQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.refresh.get({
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

export function getPostRegisterMutationKey() {
  return ['register', '/register', 'POST'] as const
}

export function getPostRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.register.post>[0]
      options: Parameters<typeof client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.register.post>[0]
            options: Parameters<typeof client.register.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSendpasswordMutationKey() {
  return ['sendpassword', '/sendpassword', 'POST'] as const
}

export function getPostSendpasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sendpassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sendpassword.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sendpassword.post>[0]
      options: Parameters<typeof client.sendpassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendpasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sendpassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSendpassword<
  TError = Exclude<Awaited<ReturnType<typeof client.sendpassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sendpassword.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sendpassword.post>[0]
            options: Parameters<typeof client.sendpassword.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSendpasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostServicesCollectorMutationKey() {
  return ['services', '/services/collector', 'POST'] as const
}

export function getPostServicesCollectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.services.collector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.services.collector.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.services.collector.post>[0]
      options: Parameters<typeof client.services.collector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServicesCollectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services.collector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServicesCollector<
  TError = Exclude<Awaited<ReturnType<typeof client.services.collector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.services.collector.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.services.collector.post>[0]
            options: Parameters<typeof client.services.collector.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServicesCollectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServicesViesSirenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.services.vies>[0]>,
) {
  return ['services', '/services/vies/{siren}', toValue(params)] as const
}

export function getServicesViesSirenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.services.vies>[0]>,
  options?: Parameters<ReturnType<typeof client.services.vies>['get']>[0],
) {
  return {
    queryKey: computed(() => getServicesViesSirenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.services
        .vies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useServicesViesSiren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.services.vies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.services.vies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServicesViesSirenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services.vies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getServicesViesSirenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.services
          .vies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
