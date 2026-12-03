import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostReportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectSettingsOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsOrganizationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectHeadSettingsOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.settings.organizations.head>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.head>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadSettingsOrganizationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSettingsOrganizationsOrganizationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.settings.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsOrganizationsOrganizationNameQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutSettingsOrganizationsOrganizationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSettingsOrganizationsOrganizationNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteSettingsOrganizationsOrganizationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.organizations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSettingsOrganizationsOrganizationNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectSettingsOrganizationsOrganizationNameReceivers<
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
  params: () => Parameters<typeof client.settings.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsOrganizationsOrganizationNameReceiversQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectSettingsOrganizationsOrganizationNameReceiversReceiverName<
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
  params: () => Parameters<typeof client.settings.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsOrganizationsOrganizationNameReceiversReceiverNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutSettingsOrganizationsOrganizationNameReceiversReceiverName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteSettingsOrganizationsOrganizationNameReceiversReceiverName<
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
  params: () => Parameters<typeof client.settings.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSettingsOrganizationsOrganizationNameReceiversReceiverNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectSettingsOrganizationsOrganizationNameSenders<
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
  params: () => Parameters<typeof client.settings.organizations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsOrganizationsOrganizationNameSendersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectSettingsOrganizationsOrganizationNameSendersSenderName<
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
  params: () => Parameters<typeof client.settings.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSettingsOrganizationsOrganizationNameSendersSenderNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutSettingsOrganizationsOrganizationNameSendersSenderName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutSettingsOrganizationsOrganizationNameSendersSenderNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteSettingsOrganizationsOrganizationNameSendersSenderName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.settings.organizations>[0],
  params2: () => Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSettingsOrganizationsOrganizationNameSendersSenderNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
