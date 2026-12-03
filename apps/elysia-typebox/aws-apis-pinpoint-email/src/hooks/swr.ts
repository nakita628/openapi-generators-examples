import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1EmailConfigurationSetsKey(
  options?: Parameters<(typeof client.v1.email)['configuration-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/configuration-sets', keyArgs] as const
}

export function useGetV1EmailConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.email)['configuration-sets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailConfigurationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['configuration-sets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.email)['configuration-sets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailConfigurationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['configuration-sets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EmailConfigurationSetsKey() {
  return ['v1', '/v1/email/configuration-sets', 'POST'] as const
}

export function usePostV1EmailConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[0]
      options?: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmailConfigurationSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[0]
        options?: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[0]
            options?: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmailConfigurationSetsConfigurationSetNameEventDestinationsKey(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
) {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    params,
  ] as const
}

export function useGetV1EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailConfigurationSetsConfigurationSetNameEventDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.email['configuration-sets'](params)['event-destinations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailConfigurationSetsConfigurationSetNameEventDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.email['configuration-sets'](params)['event-destinations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EmailConfigurationSetsConfigurationSetNameEventDestinationsKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    'POST',
  ] as const
}

export function usePostV1EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1EmailConfigurationSetsConfigurationSetNameEventDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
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
              ReturnType<
                (typeof client.v1.email)['configuration-sets']
              >['event-destinations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v1.email)['configuration-sets']
              >['event-destinations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'](params)[
          'event-destinations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmailDedicatedIpPoolsKey(
  options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/dedicated-ip-pools', keyArgs] as const
}

export function useGetV1EmailDedicatedIpPools<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDedicatedIpPoolsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['dedicated-ip-pools'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDedicatedIpPools<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDedicatedIpPoolsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['dedicated-ip-pools'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EmailDedicatedIpPoolsKey() {
  return ['v1', '/v1/email/dedicated-ip-pools', 'POST'] as const
}

export function usePostV1EmailDedicatedIpPools<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[0]
      options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmailDedicatedIpPoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[0]
        options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[0]
            options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['dedicated-ip-pools'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EmailDeliverabilityDashboardTestKey() {
  return ['v1', '/v1/email/deliverability-dashboard/test', 'POST'] as const
}

export function usePostV1EmailDeliverabilityDashboardTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>[0]
      options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmailDeliverabilityDashboardTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>[0]
        options?: Parameters<
          (typeof client.v1.email)['deliverability-dashboard']['test']['post']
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
              (typeof client.v1.email)['deliverability-dashboard']['test']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.email)['deliverability-dashboard']['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['deliverability-dashboard'].test.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmailIdentitiesKey(
  options?: Parameters<typeof client.v1.email.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/identities', keyArgs] as const
}

export function useGetV1EmailIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.identities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.email.identities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.email.identities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.email.identities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.identities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.email.identities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.email.identities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.email.identities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EmailIdentitiesKey() {
  return ['v1', '/v1/email/identities', 'POST'] as const
}

export function usePostV1EmailIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.identities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.email.identities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.email.identities.post>[0]
      options?: Parameters<typeof client.v1.email.identities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmailIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.email.identities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.email.identities.post>[0]
        options?: Parameters<typeof client.v1.email.identities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.email.identities.post>[0]
            options?: Parameters<typeof client.v1.email.identities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email.identities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmailConfigurationSetsConfigurationSetNameKey(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
) {
  return ['v1', '/v1/email/configuration-sets/{ConfigurationSetName}', params] as const
}

export function useGetV1EmailConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailConfigurationSetsConfigurationSetNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.email['configuration-sets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailConfigurationSetsConfigurationSetNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.email['configuration-sets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1EmailConfigurationSetsConfigurationSetNameKey() {
  return ['v1', '/v1/email/configuration-sets/{ConfigurationSetName}', 'DELETE'] as const
}

export function useDeleteV1EmailConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EmailConfigurationSetsConfigurationSetNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']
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
              ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'PUT',
  ] as const
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['put']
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
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'](params)
          ['event-destinations'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'DELETE',
  ] as const
}

export function useDeleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'](params)
          ['event-destinations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1EmailDedicatedIpPoolsPoolNameKey() {
  return ['v1', '/v1/email/dedicated-ip-pools/{PoolName}', 'DELETE'] as const
}

export function useDeleteV1EmailDedicatedIpPoolsPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['dedicated-ip-pools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EmailDedicatedIpPoolsPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']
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
              ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['dedicated-ip-pools'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmailIdentitiesEmailIdentityKey(
  params: Parameters<typeof client.v1.email.identities>[0],
) {
  return ['v1', '/v1/email/identities/{EmailIdentity}', params] as const
}

export function useGetV1EmailIdentitiesEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email.identities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.email.identities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailIdentitiesEmailIdentityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email.identities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailIdentitiesEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email.identities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.email.identities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailIdentitiesEmailIdentityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email.identities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1EmailIdentitiesEmailIdentityKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}', 'DELETE'] as const
}

export function useDeleteV1EmailIdentitiesEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EmailIdentitiesEmailIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email
          .identities(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmailAccountKey() {
  return ['v1', '/v1/email/account'] as const
}

export function useGetV1EmailAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.email.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.email.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1EmailAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.email.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.email.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.email.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1EmailAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.email.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesKey(
  options: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    keyArgs,
  ] as const
}

export function useGetV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.email['deliverability-dashboard'][
            'blacklist-report#BlacklistItemNames'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.email['deliverability-dashboard'][
            'blacklist-report#BlacklistItemNames'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailDedicatedIpsIPKey(
  params: Parameters<(typeof client.v1.email)['dedicated-ips']>[0],
) {
  return ['v1', '/v1/email/dedicated-ips/{IP}', params] as const
}

export function useGetV1EmailDedicatedIpsIP<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['dedicated-ips']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDedicatedIpsIPKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['dedicated-ips'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDedicatedIpsIP<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['dedicated-ips']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDedicatedIpsIPKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['dedicated-ips'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailDedicatedIpsKey(
  options?: Parameters<(typeof client.v1.email)['dedicated-ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/dedicated-ips', keyArgs] as const
}

export function useGetV1EmailDedicatedIps<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.email)['dedicated-ips']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDedicatedIpsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['dedicated-ips'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDedicatedIps<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.email)['dedicated-ips']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDedicatedIpsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['dedicated-ips'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailDeliverabilityDashboardKey() {
  return ['v1', '/v1/email/deliverability-dashboard'] as const
}

export function useGetV1EmailDeliverabilityDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['deliverability-dashboard'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDeliverabilityDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['deliverability-dashboard'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EmailDeliverabilityDashboardKey() {
  return ['v1', '/v1/email/deliverability-dashboard', 'PUT'] as const
}

export function usePutV1EmailDeliverabilityDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[0]
      options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailDeliverabilityDashboardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[0]
        options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[0]
            options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['deliverability-dashboard'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmailDeliverabilityDashboardTestReportsReportIdKey(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>[0],
) {
  return ['v1', '/v1/email/deliverability-dashboard/test-reports/{ReportId}', params] as const
}

export function useGetV1EmailDeliverabilityDashboardTestReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardTestReportsReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          ['test-reports'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDeliverabilityDashboardTestReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardTestReportsReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          ['test-reports'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailDeliverabilityDashboardCampaignsCampaignIdKey(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>[0],
) {
  return ['v1', '/v1/email/deliverability-dashboard/campaigns/{CampaignId}', params] as const
}

export function useGetV1EmailDeliverabilityDashboardCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          .campaigns(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDeliverabilityDashboardCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          .campaigns(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailDeliverabilityDashboardTestReportsKey(
  options?: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/deliverability-dashboard/test-reports', keyArgs] as const
}

export function useGetV1EmailDeliverabilityDashboardTestReports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardTestReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.email['deliverability-dashboard']['test-reports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDeliverabilityDashboardTestReports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardTestReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.email['deliverability-dashboard']['test-reports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateKey(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['domains']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.v1.email)['deliverability-dashboard']['domains']
    >['campaigns#StartDate&EndDate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/email/deliverability-dashboard/domains/{SubscribedDomain}/campaigns#StartDate&EndDate',
    params,
    keyArgs,
  ] as const
}

export function useGetV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['domains']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.email)['deliverability-dashboard']['domains']
            >['campaigns#StartDate&EndDate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.v1.email)['deliverability-dashboard']['domains']
      >['campaigns#StartDate&EndDate']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.email)['deliverability-dashboard']['domains']
            >['campaigns#StartDate&EndDate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          .domains(params)
          ['campaigns#StartDate&EndDate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['deliverability-dashboard']['domains']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.email)['deliverability-dashboard']['domains']
            >['campaigns#StartDate&EndDate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.v1.email)['deliverability-dashboard']['domains']
      >['campaigns#StartDate&EndDate']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.email)['deliverability-dashboard']['domains']
            >['campaigns#StartDate&EndDate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          .domains(params)
          ['campaigns#StartDate&EndDate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmailTagsResourceArnKey(
  options: Parameters<(typeof client.v1.email)['tags#ResourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/tags#ResourceArn', keyArgs] as const
}

export function useGetV1EmailTagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.email)['tags#ResourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailTagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['tags#ResourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmailTagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.email)['tags#ResourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmailTagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.email['tags#ResourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EmailAccountDedicatedIpsWarmupKey() {
  return ['v1', '/v1/email/account/dedicated-ips/warmup', 'PUT'] as const
}

export function usePutV1EmailAccountDedicatedIpsWarmup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>[0]
      options?: Parameters<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailAccountDedicatedIpsWarmupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>[0]
        options?: Parameters<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>[0]
            options?: Parameters<
              (typeof client.v1.email.account)['dedicated-ips']['warmup']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email.account['dedicated-ips'].warmup.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailAccountSendingKey() {
  return ['v1', '/v1/email/account/sending', 'PUT'] as const
}

export function usePutV1EmailAccountSending<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.account.sending.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.email.account.sending.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.email.account.sending.put>[0]
      options?: Parameters<typeof client.v1.email.account.sending.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailAccountSendingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.email.account.sending.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.email.account.sending.put>[0]
        options?: Parameters<typeof client.v1.email.account.sending.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.email.account.sending.put>[0]
            options?: Parameters<typeof client.v1.email.account.sending.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email.account.sending.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/delivery-options',
    'PUT',
  ] as const
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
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
              ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'](params)[
          'delivery-options'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameReputationOptionsKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/reputation-options',
    'PUT',
  ] as const
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameReputationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV1EmailConfigurationSetsConfigurationSetNameReputationOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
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
              ReturnType<
                (typeof client.v1.email)['configuration-sets']
              >['reputation-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v1.email)['configuration-sets']
              >['reputation-options']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'](params)[
          'reputation-options'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameSendingKey() {
  return ['v1', '/v1/email/configuration-sets/{ConfigurationSetName}/sending', 'PUT'] as const
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameSending<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailConfigurationSetsConfigurationSetNameSendingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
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
              ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'](params).sending.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/tracking-options',
    'PUT',
  ] as const
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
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
              ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['configuration-sets'](params)[
          'tracking-options'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailDedicatedIpsIPPoolKey() {
  return ['v1', '/v1/email/dedicated-ips/{IP}/pool', 'PUT'] as const
}

export function usePutV1EmailDedicatedIpsIPPool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['dedicated-ips']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailDedicatedIpsIPPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']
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
              ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['dedicated-ips'](params).pool.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailDedicatedIpsIPWarmupKey() {
  return ['v1', '/v1/email/dedicated-ips/{IP}/warmup', 'PUT'] as const
}

export function usePutV1EmailDedicatedIpsIPWarmup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.email)['dedicated-ips']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailDedicatedIpsIPWarmupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']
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
              ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['dedicated-ips'](params).warmup.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailIdentitiesEmailIdentityDkimKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}/dkim', 'PUT'] as const
}

export function usePutV1EmailIdentitiesEmailIdentityDkim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailIdentitiesEmailIdentityDkimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email
          .identities(params)
          .dkim.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailIdentitiesEmailIdentityFeedbackKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}/feedback', 'PUT'] as const
}

export function usePutV1EmailIdentitiesEmailIdentityFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['feedback']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['feedback']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email.identities>['feedback']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email.identities>['feedback']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailIdentitiesEmailIdentityFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['feedback']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email.identities>['feedback']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email.identities>['feedback']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.email.identities>['feedback']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.email.identities>['feedback']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email
          .identities(params)
          .feedback.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailIdentitiesEmailIdentityMailFromKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}/mail-from', 'PUT'] as const
}

export function usePutV1EmailIdentitiesEmailIdentityMailFrom<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailIdentitiesEmailIdentityMailFromKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.email.identities>['mail-from']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email
          .identities(params)
          ['mail-from'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EmailOutboundEmailsKey() {
  return ['v1', '/v1/email/outbound-emails', 'POST'] as const
}

export function usePostV1EmailOutboundEmails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['outbound-emails']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['outbound-emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[0]
      options?: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmailOutboundEmailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['outbound-emails']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[0]
        options?: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[0]
            options?: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['outbound-emails'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EmailTagsKey() {
  return ['v1', '/v1/email/tags', 'POST'] as const
}

export function usePostV1EmailTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.email.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.email.tags.post>[0]
      options?: Parameters<typeof client.v1.email.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmailTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.email.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.email.tags.post>[0]
        options?: Parameters<typeof client.v1.email.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.email.tags.post>[0]
            options?: Parameters<typeof client.v1.email.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1EmailTagsResourceArnTagKeysKey() {
  return ['v1', '/v1/email/tags#ResourceArn&TagKeys', 'DELETE'] as const
}

export function useDeleteV1EmailTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[0]
      options: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EmailTagsResourceArnTagKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[0]
        options: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[0]
            options: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email['tags#ResourceArn&TagKeys'].delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
