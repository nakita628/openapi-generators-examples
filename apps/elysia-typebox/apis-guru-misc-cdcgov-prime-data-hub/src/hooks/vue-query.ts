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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reports.post>[0]
            options: Parameters<typeof client.reports.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getSettingsOrganizationsQueryOptions(
  options?: Parameters<typeof client.settings.organizations.get>[0],
) {
  return {
    queryKey: getSettingsOrganizationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.organizations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.organizations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSettingsOrganizationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.organizations.get({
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

export function getHeadSettingsOrganizationsQueryKey() {
  return ['settings', '/settings/organizations'] as const
}

export function getHeadSettingsOrganizationsQueryOptions(
  options?: Parameters<typeof client.settings.organizations.head>[0],
) {
  return {
    queryKey: getHeadSettingsOrganizationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings.organizations.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.settings.organizations.head>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.settings.organizations.head>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadSettingsOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.organizations.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadSettingsOrganizationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings.organizations.head({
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

export function getSettingsOrganizationsOrganizationNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
) {
  return ['settings', '/settings/organizations/{organizationName}', toValue(params)] as const
}

export function getSettingsOrganizationsOrganizationNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.settings.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getSettingsOrganizationsOrganizationNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsOrganizationsOrganizationNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSettingsOrganizationsOrganizationNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>) {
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
      const { data, error } = await client.settings
        .organizations(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>) {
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
      const { data, error } = await client.settings
        .organizations(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
) {
  return [
    'settings',
    '/settings/organizations/{organizationName}/receivers',
    toValue(params),
  ] as const
}

export function getSettingsOrganizationsOrganizationNameReceiversQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.settings.organizations>['receivers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSettingsOrganizationsOrganizationNameReceiversQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings
        .organizations(toValue(params))
        .receivers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsOrganizationsOrganizationNameReceiversQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSettingsOrganizationsOrganizationNameReceiversQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings
          .organizations(toValue(params))
          .receivers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0]
  >,
) {
  return [
    'settings',
    '/settings/organizations/{organizationName}/receivers/{receiverName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings
        .organizations(toValue(params))
        .receivers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings
          .organizations(toValue(params))
          .receivers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0]
  >,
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
        .organizations(toValue(params))
        .receivers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0]
  >,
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
        .organizations(toValue(params))
        .receivers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
) {
  return [
    'settings',
    '/settings/organizations/{organizationName}/senders',
    toValue(params),
  ] as const
}

export function getSettingsOrganizationsOrganizationNameSendersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.settings.organizations>['senders']['get']>[0],
) {
  return {
    queryKey: computed(() => getSettingsOrganizationsOrganizationNameSendersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings
        .organizations(toValue(params))
        .senders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsOrganizationsOrganizationNameSendersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSettingsOrganizationsOrganizationNameSendersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings
          .organizations(toValue(params))
          .senders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0]
  >,
) {
  return [
    'settings',
    '/settings/organizations/{organizationName}/senders/{senderName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSettingsOrganizationsOrganizationNameSendersSenderNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.settings
        .organizations(toValue(params))
        .senders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSettingsOrganizationsOrganizationNameSendersSenderNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.settings
          .organizations(toValue(params))
          .senders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0]
  >,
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
        .organizations(toValue(params))
        .senders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0]
  >,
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
        .organizations(toValue(params))
        .senders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.settings.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
