import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getReportsKey() {
  return ['reports'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getPostReportsKey() {
  return ['reports', '/reports', 'POST'] as const
}

export function usePostReports<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reports.post>[0]
      options: Parameters<typeof client.reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reports.post>[0]
        options: Parameters<typeof client.reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reports.post>[0]
            options: Parameters<typeof client.reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsOrganizationsKey() {
  return ['settings', '/settings/organizations'] as const
}

export function useGetSettingsOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.settings.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.settings.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getHeadSettingsOrganizationsKey() {
  return ['settings', '/settings/organizations'] as const
}

export function useHeadSettingsOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.settings.organizations.head>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.organizations.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadSettingsOrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.settings.organizations.head>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.organizations.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadSettingsOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.organizations.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.settings.organizations.head>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.organizations.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadSettingsOrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.settings.organizations.head>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.organizations.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsOrganizationsOrganizationNameKey(
  params: Parameters<typeof client.settings.organizations>[0],
) {
  return ['settings', '/settings/organizations/{organizationName}', params] as const
}

export function useGetSettingsOrganizationsOrganizationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.settings.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsOrganizationsOrganizationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.settings.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSettingsOrganizationsOrganizationNameKey() {
  return ['settings', '/settings/organizations/{organizationName}', 'PUT'] as const
}

export function usePutSettingsOrganizationsOrganizationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.settings.organizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.settings.organizations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsOrganizationsOrganizationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.settings.organizations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.settings.organizations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.settings.organizations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.settings.organizations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings
          .organizations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSettingsOrganizationsOrganizationNameKey() {
  return ['settings', '/settings/organizations/{organizationName}', 'DELETE'] as const
}

export function useDeleteSettingsOrganizationsOrganizationName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSettingsOrganizationsOrganizationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.settings.organizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings
          .organizations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsOrganizationsOrganizationNameReceiversKey(
  params: Parameters<typeof client.settings.organizations>[0],
) {
  return ['settings', '/settings/organizations/{organizationName}/receivers', params] as const
}

export function useGetSettingsOrganizationsOrganizationNameReceivers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.settings.organizations>['receivers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameReceiversKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings
          .organizations(params)
          .receivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsOrganizationsOrganizationNameReceivers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.settings.organizations>['receivers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameReceiversKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings
          .organizations(params)
          .receivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsOrganizationsOrganizationNameReceiversReceiverNameKey(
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

export function useGetSettingsOrganizationsOrganizationNameReceiversReceiverName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameReceiversReceiverNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings
          .organizations(params)
          .receivers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsOrganizationsOrganizationNameReceiversReceiverName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameReceiversReceiverNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings
          .organizations(params)
          .receivers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSettingsOrganizationsOrganizationNameReceiversReceiverNameKey() {
  return [
    'settings',
    '/settings/organizations/{organizationName}/receivers/{receiverName}',
    'PUT',
  ] as const
}

export function usePutSettingsOrganizationsOrganizationNameReceiversReceiverName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsOrganizationsOrganizationNameReceiversReceiverNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings
          .organizations(params)
          .receivers(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSettingsOrganizationsOrganizationNameReceiversReceiverNameKey() {
  return [
    'settings',
    '/settings/organizations/{organizationName}/receivers/{receiverName}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['receivers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteSettingsOrganizationsOrganizationNameReceiversReceiverNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.settings.organizations>['receivers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings
          .organizations(params)
          .receivers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsOrganizationsOrganizationNameSendersKey(
  params: Parameters<typeof client.settings.organizations>[0],
) {
  return ['settings', '/settings/organizations/{organizationName}/senders', params] as const
}

export function useGetSettingsOrganizationsOrganizationNameSenders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.settings.organizations>['senders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameSendersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings
          .organizations(params)
          .senders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsOrganizationsOrganizationNameSenders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.settings.organizations>['senders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameSendersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings.organizations>['senders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings
          .organizations(params)
          .senders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsOrganizationsOrganizationNameSendersSenderNameKey(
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

export function useGetSettingsOrganizationsOrganizationNameSendersSenderName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameSendersSenderNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings
          .organizations(params)
          .senders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsOrganizationsOrganizationNameSendersSenderName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsOrganizationsOrganizationNameSendersSenderNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings
          .organizations(params)
          .senders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSettingsOrganizationsOrganizationNameSendersSenderNameKey() {
  return [
    'settings',
    '/settings/organizations/{organizationName}/senders/{senderName}',
    'PUT',
  ] as const
}

export function usePutSettingsOrganizationsOrganizationNameSendersSenderName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsOrganizationsOrganizationNameSendersSenderNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings
          .organizations(params)
          .senders(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSettingsOrganizationsOrganizationNameSendersSenderNameKey() {
  return [
    'settings',
    '/settings/organizations/{organizationName}/senders/{senderName}',
    'DELETE',
  ] as const
}

export function useDeleteSettingsOrganizationsOrganizationNameSendersSenderName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.organizations>[0],
  params2: Parameters<ReturnType<typeof client.settings.organizations>['senders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSettingsOrganizationsOrganizationNameSendersSenderNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.settings.organizations>['senders']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.settings
          .organizations(params)
          .senders(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
