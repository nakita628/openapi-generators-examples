import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV05Key() {
  return ['v0.5'] as const
}

export function getGetV05WellKnownOpenidConfigurationKey() {
  return ['v0.5', '/v0.5/.well-known/openid-configuration'] as const
}

export function useGetV05WellKnownOpenidConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV05WellKnownOpenidConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['v0.5']['.well-known']['openid-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV05WellKnownOpenidConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV05WellKnownOpenidConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['v0.5']['.well-known']['openid-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV05CareContextsDiscoverKey() {
  return ['v0.5', '/v0.5/care-contexts/discover', 'POST'] as const
}

export function usePostV05CareContextsDiscover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['discover']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['discover']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['care-contexts']['discover']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['care-contexts']['discover']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05CareContextsDiscoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['discover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['care-contexts']['discover']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['care-contexts']['discover']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['care-contexts']['discover']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['care-contexts']['discover']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['care-contexts'].discover.post(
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

export function getPostV05CareContextsOnDiscoverKey() {
  return ['v0.5', '/v0.5/care-contexts/on-discover', 'POST'] as const
}

export function usePostV05CareContextsOnDiscover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05CareContextsOnDiscoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['care-contexts']['on-discover'].post(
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

export function getGetV05CertsKey() {
  return ['v0.5', '/v0.5/certs'] as const
}

export function useGetV05Certs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['v0.5']['certs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV05CertsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v0.5'].certs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV05Certs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['v0.5']['certs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV05CertsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v0.5'].certs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV05ConsentsHipNotifyKey() {
  return ['v0.5', '/v0.5/consents/hip/notify', 'POST'] as const
}

export function usePostV05ConsentsHipNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['hip']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['hip']['notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentsHipNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consents']['hip']['notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consents']['hip']['notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consents']['hip']['notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['hip']['notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].consents.hip.notify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05ConsentsHipOnNotifyKey() {
  return ['v0.5', '/v0.5/consents/hip/on-notify', 'POST'] as const
}

export function usePostV05ConsentsHipOnNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentsHipOnNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].consents.hip['on-notify'].post(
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

export function getPostV05HealthInformationHipOnRequestKey() {
  return ['v0.5', '/v0.5/health-information/hip/on-request', 'POST'] as const
}

export function usePostV05HealthInformationHipOnRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['hip']['on-request']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['health-information']['hip']['on-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['v0.5']['health-information']['hip']['on-request']['post']
      >[0]
      options: Parameters<
        (typeof client)['v0.5']['health-information']['hip']['on-request']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05HealthInformationHipOnRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['v0.5']['health-information']['hip']['on-request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['v0.5']['health-information']['hip']['on-request']['post']
        >[0]
        options: Parameters<
          (typeof client)['v0.5']['health-information']['hip']['on-request']['post']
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
              (typeof client)['v0.5']['health-information']['hip']['on-request']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['hip']['on-request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['health-information'].hip['on-request'].post(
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

export function getPostV05HealthInformationHipRequestKey() {
  return ['v0.5', '/v0.5/health-information/hip/request', 'POST'] as const
}

export function usePostV05HealthInformationHipRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['hip']['request']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['hip']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['hip']['request']['post']>[0]
      options: Parameters<
        (typeof client)['v0.5']['health-information']['hip']['request']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05HealthInformationHipRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['v0.5']['health-information']['hip']['request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['health-information']['hip']['request']['post']>[0]
        options: Parameters<
          (typeof client)['v0.5']['health-information']['hip']['request']['post']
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
              (typeof client)['v0.5']['health-information']['hip']['request']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['hip']['request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['health-information'].hip.request.post(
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

export function getPostV05HealthInformationNotifyKey() {
  return ['v0.5', '/v0.5/health-information/notify', 'POST'] as const
}

export function usePostV05HealthInformationNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['health-information']['notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05HealthInformationNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['health-information']['notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['health-information'].notify.post(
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

export function getPostV05HealthInformationTransferKey() {
  return ['v0.5', '/v0.5/health-information/transfer', 'POST'] as const
}

export function usePostV05HealthInformationTransfer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['health-information']['transfer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['transfer']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['health-information']['transfer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05HealthInformationTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['health-information']['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['health-information']['transfer']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['health-information']['transfer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['health-information']['transfer']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['transfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['health-information'].transfer.post(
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

export function getGetV05HeartbeatKey() {
  return ['v0.5', '/v0.5/heartbeat'] as const
}

export function useGetV05Heartbeat<
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['v0.5']['heartbeat']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV05HeartbeatKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v0.5'].heartbeat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV05Heartbeat<
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['v0.5']['heartbeat']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV05HeartbeatKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v0.5'].heartbeat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV05LinksLinkAddContextsKey() {
  return ['v0.5', '/v0.5/links/link/add-contexts', 'POST'] as const
}

export function usePostV05LinksLinkAddContexts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05LinksLinkAddContextsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].links.link['add-contexts'].post(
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

export function getPostV05LinksLinkConfirmKey() {
  return ['v0.5', '/v0.5/links/link/confirm', 'POST'] as const
}

export function usePostV05LinksLinkConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['confirm']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['confirm']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['confirm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05LinksLinkConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['links']['link']['confirm']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['links']['link']['confirm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['links']['link']['confirm']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['links']['link']['confirm']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].links.link.confirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05LinksLinkInitKey() {
  return ['v0.5', '/v0.5/links/link/init', 'POST'] as const
}

export function usePostV05LinksLinkInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['init']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['init']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['init']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05LinksLinkInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['init']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['links']['link']['init']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['links']['link']['init']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['links']['link']['init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['links']['link']['init']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].links.link.init.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05LinksLinkOnAddContextsKey() {
  return ['v0.5', '/v0.5/links/link/on-add-contexts', 'POST'] as const
}

export function usePostV05LinksLinkOnAddContexts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['links']['link']['on-add-contexts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-add-contexts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['on-add-contexts']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['on-add-contexts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05LinksLinkOnAddContextsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-add-contexts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['links']['link']['on-add-contexts']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['links']['link']['on-add-contexts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['links']['link']['on-add-contexts']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['links']['link']['on-add-contexts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].links.link['on-add-contexts'].post(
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

export function getPostV05LinksLinkOnConfirmKey() {
  return ['v0.5', '/v0.5/links/link/on-confirm', 'POST'] as const
}

export function usePostV05LinksLinkOnConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05LinksLinkOnConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].links.link['on-confirm'].post(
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

export function getPostV05LinksLinkOnInitKey() {
  return ['v0.5', '/v0.5/links/link/on-init', 'POST'] as const
}

export function usePostV05LinksLinkOnInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-init']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-init']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05LinksLinkOnInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-init']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].links.link['on-init'].post(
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

export function getPostV05PatientsProfileOnShareKey() {
  return ['v0.5', '/v0.5/patients/profile/on-share', 'POST'] as const
}

export function usePostV05PatientsProfileOnShare<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05PatientsProfileOnShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['patients']['profile']['on-share']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].patients.profile['on-share'].post(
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

export function getPostV05PatientsProfileShareKey() {
  return ['v0.5', '/v0.5/patients/profile/share', 'POST'] as const
}

export function usePostV05PatientsProfileShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['profile']['share']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['profile']['share']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['profile']['share']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['profile']['share']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05PatientsProfileShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['patients']['profile']['share']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['patients']['profile']['share']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['patients']['profile']['share']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['patients']['profile']['share']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['patients']['profile']['share']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].patients.profile.share.post(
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

export function getPostV05PatientsSmsNotifyKey() {
  return ['v0.5', '/v0.5/patients/sms/notify', 'POST'] as const
}

export function usePostV05PatientsSmsNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['sms']['notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['sms']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['sms']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['sms']['notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05PatientsSmsNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['patients']['sms']['notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['patients']['sms']['notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['patients']['sms']['notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['patients']['sms']['notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['patients']['sms']['notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].patients.sms.notify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05PatientsSmsOnNotifyKey() {
  return ['v0.5', '/v0.5/patients/sms/on-notify', 'POST'] as const
}

export function usePostV05PatientsSmsOnNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05PatientsSmsOnNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['patients']['sms']['on-notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].patients.sms['on-notify'].post(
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

export function getPostV05SessionsKey() {
  return ['v0.5', '/v0.5/sessions', 'POST'] as const
}

export function usePostV05Sessions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['sessions']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['sessions']['post']>[0]
      options?: Parameters<(typeof client)['v0.5']['sessions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05SessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['sessions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['sessions']['post']>[0]
        options?: Parameters<(typeof client)['v0.5']['sessions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['sessions']['post']>[0]
            options?: Parameters<(typeof client)['v0.5']['sessions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05UsersAuthConfirmKey() {
  return ['v0.5', '/v0.5/users/auth/confirm', 'POST'] as const
}

export function usePostV05UsersAuthConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['confirm']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05UsersAuthConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].users.auth.confirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05UsersAuthFetchModesKey() {
  return ['v0.5', '/v0.5/users/auth/fetch-modes', 'POST'] as const
}

export function usePostV05UsersAuthFetchModes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05UsersAuthFetchModesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].users.auth['fetch-modes'].post(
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

export function getPostV05UsersAuthInitKey() {
  return ['v0.5', '/v0.5/users/auth/init', 'POST'] as const
}

export function usePostV05UsersAuthInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['init']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['init']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05UsersAuthInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['init']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].users.auth.init.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05UsersAuthNotifyKey() {
  return ['v0.5', '/v0.5/users/auth/notify', 'POST'] as const
}

export function usePostV05UsersAuthNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05UsersAuthNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].users.auth.notify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05UsersAuthOnConfirmKey() {
  return ['v0.5', '/v0.5/users/auth/on-confirm', 'POST'] as const
}

export function usePostV05UsersAuthOnConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05UsersAuthOnConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].users.auth['on-confirm'].post(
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

export function getPostV05UsersAuthOnFetchModesKey() {
  return ['v0.5', '/v0.5/users/auth/on-fetch-modes', 'POST'] as const
}

export function usePostV05UsersAuthOnFetchModes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05UsersAuthOnFetchModesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].users.auth['on-fetch-modes'].post(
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

export function getPostV05UsersAuthOnInitKey() {
  return ['v0.5', '/v0.5/users/auth/on-init', 'POST'] as const
}

export function usePostV05UsersAuthOnInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-init']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-init']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05UsersAuthOnInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-init']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].users.auth['on-init'].post(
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

export function getPostV05UsersAuthOnNotifyKey() {
  return ['v0.5', '/v0.5/users/auth/on-notify', 'POST'] as const
}

export function usePostV05UsersAuthOnNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05UsersAuthOnNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].users.auth['on-notify'].post(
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
