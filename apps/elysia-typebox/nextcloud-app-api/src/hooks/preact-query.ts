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

export function getPostOcsV2PhpAppsAppApiApiV1LogMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/log', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1LogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1LogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.log.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1Log<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']>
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1LogMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1UsersQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/users'] as const
}

export function getOcsV2PhpAppsAppApiApiV1UsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UsersQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1UsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1Users<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1Users<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsAppApiAppsStatusAppIdMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/apps/status/{appId}', 'PUT'] as const
}

export function getPutOcsV2PhpAppsAppApiAppsStatusAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsAppApiAppsStatusAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.apps
        .status(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsAppApiAppsStatusAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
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
  const mutationDefaults = getPutOcsV2PhpAppsAppApiAppsStatusAppIdMutationOptions<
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

export function getPutOcsV2PhpAppsAppApiExAppStatusMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/ex-app/status', 'PUT'] as const
}

export function getPutOcsV2PhpAppsAppApiExAppStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsAppApiExAppStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api['ex-app'].status.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsAppApiExAppStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']>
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
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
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
  const mutationDefaults = getPutOcsV2PhpAppsAppApiExAppStatusMutationOptions<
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

export function getOcsV2PhpAppsAppApiExAppStateQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/ex-app/state'] as const
}

export function getOcsV2PhpAppsAppApiExAppStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiExAppStateQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiExAppStateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api['ex-app'].state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiExAppState<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiExAppStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiExAppStateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiExAppState<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiExAppStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiExAppStateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/info/nextcloud_url/absolute', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.app_api.api.v1.info.nextcloud_url.absolute.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsolute<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsolute<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppConfigMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/config', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1ExAppConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1['ex-app'].config.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1ExAppConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1ExAppConfigMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1ExAppConfigMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/config', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1ExAppConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1ExAppConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1[
        'ex-app'
      ].config.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1ExAppConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1ExAppConfigMutationOptions<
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

export function getPostOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/config/get-values', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1['ex-app'].config[
        'get-values'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1ExAppConfigGetValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesMutationOptions<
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

export function getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1[
        'ex-app'
      ].preference.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1ExAppPreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1[
        'ex-app'
      ].preference.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1ExAppPreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceMutationOptions<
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

export function getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference/get-values', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1['ex-app'].preference[
        'get-values'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesMutationOptions<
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

export function getPostOcsV2PhpAppsAppApiApiV1NotificationMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/notification', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1NotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1NotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.notification.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1Notification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1NotificationMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1OccCommandQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/occ_command', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1OccCommandQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1OccCommandQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1OccCommandQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.occ_command.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1OccCommand<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1OccCommandQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1OccCommandQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1OccCommand<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1OccCommandQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1OccCommandQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1OccCommandMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/occ_command', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1OccCommandMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1OccCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.occ_command.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1OccCommand<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1OccCommandMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1OccCommandMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/occ_command', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1OccCommandMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1OccCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.occ_command.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1OccCommand<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1OccCommandMutationOptions<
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

export function getPostOcsV2PhpAppsAppApiApiV1TalkBotMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/talk_bot', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1TalkBotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1TalkBotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.talk_bot.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1TalkBot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']>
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1TalkBotMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1TalkBotMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/talk_bot', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1TalkBotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1TalkBotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.talk_bot.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1TalkBot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1TalkBotMutationOptions<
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

export function getPostOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/talk_proxy/{appId}/{route}', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1
        .talk_proxy(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRoute<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
              >
            >['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
        'files-actions-menu'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
        'files-actions-menu'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
        'files-actions-menu'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuMutationOptions<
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

export function getPostOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v2/ui/files-actions-menu', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v2.ui[
        'files-actions-menu'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV2UiFilesActionsMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1UiTopMenuQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1UiTopMenuQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiTopMenuQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1UiTopMenuQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui['top-menu'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1UiTopMenu<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiTopMenuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiTopMenuQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1UiTopMenu<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiTopMenuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiTopMenuQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1UiTopMenuMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1UiTopMenuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1UiTopMenuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui['top-menu'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1UiTopMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1UiTopMenuMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiTopMenuMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1UiTopMenuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1UiTopMenuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui['top-menu'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiTopMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1UiTopMenuMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1UiInitialStateQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1UiInitialStateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiInitialStateQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1UiInitialStateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
        'initial-state'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1UiInitialState<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiInitialStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiInitialStateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1UiInitialState<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiInitialStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiInitialStateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1UiInitialStateMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1UiInitialStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1UiInitialStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
        'initial-state'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1UiInitialState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1UiInitialStateMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiInitialStateMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1UiInitialStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1UiInitialStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
        'initial-state'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiInitialState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1UiInitialStateMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1UiScriptQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/script', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1UiScriptQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiScriptQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1UiScriptQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.script.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1UiScript<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiScriptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiScriptQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1UiScript<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiScriptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiScriptQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1UiScriptMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/script', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1UiScriptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1UiScriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.script.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1UiScript<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1UiScriptMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiScriptMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/script', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1UiScriptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1UiScriptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.script.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiScript<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1UiScriptMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1UiStyleQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/style', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1UiStyleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiStyleQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1UiStyleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.style.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1UiStyle<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiStyleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiStyleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1UiStyle<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiStyleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiStyleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1UiStyleMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/style', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1UiStyleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1UiStyleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.style.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1UiStyle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1UiStyleMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiStyleMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/style', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1UiStyleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1UiStyleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.style.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiStyle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1UiStyleMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1UiSettingsQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/settings', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1UiSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiSettingsQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1UiSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1UiSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1UiSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1UiSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1UiSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1UiSettingsMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/settings', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1UiSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1UiSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.settings.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1UiSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1UiSettingsMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiSettingsMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/settings', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1UiSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1UiSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.settings.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1UiSettingsMutationOptions<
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

export function getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing', keyArgs] as const
}

export function getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingQueryKey>
  >({
    queryKey: getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.app_api.api.v1.ai_provider.task_processing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.app_api.api.v1.ai_provider.task_processing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].apps.app_api.api.v1.ai_provider.task_processing.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingMutationOptions<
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

export function getPostOcsV2PhpAppsAppApiApiV1SetupCheckMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/setup_check', 'POST'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1SetupCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpAppsAppApiApiV1SetupCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.setup_check.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpAppsAppApiApiV1SetupCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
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
  const mutationDefaults = getPostOcsV2PhpAppsAppApiApiV1SetupCheckMutationOptions<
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

export function getDeleteOcsV2PhpAppsAppApiApiV1SetupCheckMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/setup_check', 'DELETE'] as const
}

export function getDeleteOcsV2PhpAppsAppApiApiV1SetupCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpAppsAppApiApiV1SetupCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.setup_check.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpAppsAppApiApiV1SetupCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
      >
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
          >[0]
          options: Parameters<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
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
  const mutationDefaults = getDeleteOcsV2PhpAppsAppApiApiV1SetupCheckMutationOptions<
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
