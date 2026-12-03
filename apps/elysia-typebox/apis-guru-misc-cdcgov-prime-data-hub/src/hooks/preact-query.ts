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

export function getReportsKey() {
  return ['reports'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getPostReportsMutationKey() {
  return ['reports', '/reports', 'POST'] as const
}

export function getPostReportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.post>[0]
      options: Parameters<typeof client.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reports.post>[0]
          options: Parameters<typeof client.reports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsOrganizationsQueryKey() {
  return ['settings', '/settings/organizations'] as const
}

export function getSettingsOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsOrganizationsQueryKey>
  >({
    queryKey: getSettingsOrganizationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.organizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.organizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadSettingsOrganizationsQueryKey() {
  return ['settings', '/settings/organizations'] as const
}

export function getHeadSettingsOrganizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.organizations.head>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.head>>['error'], null>,
>(options?: Parameters<typeof client.settings.organizations.head>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.settings.organizations.head>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadSettingsOrganizationsQueryKey>
  >({
    queryKey: getHeadSettingsOrganizationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.organizations.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadSettingsOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.organizations.head>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.organizations.head>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadSettingsOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.organizations.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadSettingsOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadSettingsOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.organizations.head>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.settings.organizations.head>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadSettingsOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.organizations.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadSettingsOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsOrganizationsOrganizationNameQueryKey(
  params: Parameters<typeof client.settings.organizations>[0],
) {
  return ['settings', '/settings/organizations/{organizationName}', params] as const
}

export function getSettingsOrganizationsOrganizationNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: Parameters<ReturnType<typeof client.settings.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsOrganizationsOrganizationNameQueryKey>
  >({
    queryKey: getSettingsOrganizationsOrganizationNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsOrganizationsOrganizationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsOrganizationsOrganizationNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsOrganizationsOrganizationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsOrganizationsOrganizationNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSettingsOrganizationsOrganizationNameMutationKey() {
  return ['settings', '/settings/organizations/{organizationName}', 'PUT'] as const
}

export function getPutSettingsOrganizationsOrganizationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.organizations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.settings.organizations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsOrganizationsOrganizationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.organizations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettingsOrganizationsOrganizationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.settings.organizations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.settings.organizations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSettingsOrganizationsOrganizationNameMutationOptions<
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

export function getDeleteSettingsOrganizationsOrganizationNameMutationKey() {
  return ['settings', '/settings/organizations/{organizationName}', 'DELETE'] as const
}

export function getDeleteSettingsOrganizationsOrganizationNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsOrganizationsOrganizationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.organizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsOrganizationsOrganizationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSettingsOrganizationsOrganizationNameMutationOptions<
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

export function getSettingsOrganizationsOrganizationNameReceiversQueryKey(
  params: Parameters<typeof client.settings.organizations>[0],
) {
  return ['settings', '/settings/organizations/{organizationName}/receivers', params] as const
}

export function getSettingsOrganizationsOrganizationNameReceiversQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: Parameters<ReturnType<typeof client.settings.organizations>['receivers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsOrganizationsOrganizationNameReceiversQueryKey>
  >({
    queryKey: getSettingsOrganizationsOrganizationNameReceiversQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .receivers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsOrganizationsOrganizationNameReceivers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameReceiversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.organizations>['receivers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsOrganizationsOrganizationNameReceiversQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsOrganizationsOrganizationNameReceivers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameReceiversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.organizations>['receivers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsOrganizationsOrganizationNameReceiversQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
) {
  return [
    'settings',
    '/settings/organizations/{organizationName}/receivers/{receiverName}',
    params,
    params2,
  ] as const
}

export function getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey>
  >({
    queryKey: getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .receivers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsOrganizationsOrganizationNameReceiversReceiverName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsOrganizationsOrganizationNameReceiversReceiverName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationKey() {
  return [
    'settings',
    '/settings/organizations/{organizationName}/receivers/{receiverName}',
    'PUT',
  ] as const
}

export function getPutSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .receivers(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettingsOrganizationsOrganizationNameReceiversReceiverName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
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
    getPutSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationOptions<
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

export function getDeleteSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationKey() {
  return [
    'settings',
    '/settings/organizations/{organizationName}/receivers/{receiverName}',
    'DELETE',
  ] as const
}

export function getDeleteSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .receivers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsOrganizationsOrganizationNameReceiversReceiverName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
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
    getDeleteSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationOptions<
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

export function getSettingsOrganizationsOrganizationNameSendersQueryKey(
  params: Parameters<typeof client.settings.organizations>[0],
) {
  return ['settings', '/settings/organizations/{organizationName}/senders', params] as const
}

export function getSettingsOrganizationsOrganizationNameSendersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: Parameters<ReturnType<typeof client.settings.organizations>['senders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsOrganizationsOrganizationNameSendersQueryKey>
  >({
    queryKey: getSettingsOrganizationsOrganizationNameSendersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .senders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsOrganizationsOrganizationNameSenders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.organizations>['senders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsOrganizationsOrganizationNameSendersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsOrganizationsOrganizationNameSenders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameSendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.organizations>['senders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsOrganizationsOrganizationNameSendersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
) {
  return [
    'settings',
    '/settings/organizations/{organizationName}/senders/{senderName}',
    params,
    params2,
  ] as const
}

export function getSettingsOrganizationsOrganizationNameSendersSenderNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey>
  >({
    queryKey: getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .senders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsOrganizationsOrganizationNameSendersSenderName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsOrganizationsOrganizationNameSendersSenderNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsOrganizationsOrganizationNameSendersSenderName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsOrganizationsOrganizationNameSendersSenderNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutSettingsOrganizationsOrganizationNameSendersSenderNameMutationKey() {
  return [
    'settings',
    '/settings/organizations/{organizationName}/senders/{senderName}',
    'PUT',
  ] as const
}

export function getPutSettingsOrganizationsOrganizationNameSendersSenderNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsOrganizationsOrganizationNameSendersSenderNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .senders(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettingsOrganizationsOrganizationNameSendersSenderName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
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
    getPutSettingsOrganizationsOrganizationNameSendersSenderNameMutationOptions<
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

export function getDeleteSettingsOrganizationsOrganizationNameSendersSenderNameMutationKey() {
  return [
    'settings',
    '/settings/organizations/{organizationName}/senders/{senderName}',
    'DELETE',
  ] as const
}

export function getDeleteSettingsOrganizationsOrganizationNameSendersSenderNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSettingsOrganizationsOrganizationNameSendersSenderNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings
        .organizations(params)
        .senders(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSettingsOrganizationsOrganizationNameSendersSenderName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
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
    getDeleteSettingsOrganizationsOrganizationNameSendersSenderNameMutationOptions<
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
