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

export function getPostV05ConsentRequestsInitKey() {
  return ['v0.5', '/v0.5/consent-requests/init', 'POST'] as const
}

export function usePostV05ConsentRequestsInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['init']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['init']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentRequestsInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['init']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['consent-requests'].init.post(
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

export function getPostV05ConsentRequestsOnInitKey() {
  return ['v0.5', '/v0.5/consent-requests/on-init', 'POST'] as const
}

export function usePostV05ConsentRequestsOnInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-init']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-init']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentRequestsOnInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-init']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['consent-requests']['on-init'].post(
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

export function getPostV05ConsentRequestsOnStatusKey() {
  return ['v0.5', '/v0.5/consent-requests/on-status', 'POST'] as const
}

export function usePostV05ConsentRequestsOnStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-status']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-status']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentRequestsOnStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['consent-requests']['on-status'].post(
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

export function getPostV05ConsentRequestsStatusKey() {
  return ['v0.5', '/v0.5/consent-requests/status', 'POST'] as const
}

export function usePostV05ConsentRequestsStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['status']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentRequestsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['consent-requests'].status.post(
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

export function getPostV05ConsentsFetchKey() {
  return ['v0.5', '/v0.5/consents/fetch', 'POST'] as const
}

export function usePostV05ConsentsFetch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['fetch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['fetch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentsFetchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consents']['fetch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].consents.fetch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05ConsentsHiuNotifyKey() {
  return ['v0.5', '/v0.5/consents/hiu/notify', 'POST'] as const
}

export function usePostV05ConsentsHiuNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentsHiuNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].consents.hiu.notify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05ConsentsHiuOnNotifyKey() {
  return ['v0.5', '/v0.5/consents/hiu/on-notify', 'POST'] as const
}

export function usePostV05ConsentsHiuOnNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentsHiuOnNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].consents.hiu['on-notify'].post(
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

export function getPostV05ConsentsOnFetchKey() {
  return ['v0.5', '/v0.5/consents/on-fetch', 'POST'] as const
}

export function usePostV05ConsentsOnFetch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['on-fetch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['on-fetch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05ConsentsOnFetchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['consents']['on-fetch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].consents['on-fetch'].post(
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

export function getPostV05HealthInformationCmRequestKey() {
  return ['v0.5', '/v0.5/health-information/cm/request', 'POST'] as const
}

export function usePostV05HealthInformationCmRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['cm']['request']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['cm']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['cm']['request']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['health-information']['cm']['request']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05HealthInformationCmRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['health-information']['cm']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['health-information']['cm']['request']['post']>[0]
        options: Parameters<
          (typeof client)['v0.5']['health-information']['cm']['request']['post']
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
              (typeof client)['v0.5']['health-information']['cm']['request']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['cm']['request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['health-information'].cm.request.post(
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

export function getPostV05HealthInformationHiuOnRequestKey() {
  return ['v0.5', '/v0.5/health-information/hiu/on-request', 'POST'] as const
}

export function usePostV05HealthInformationHiuOnRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['hiu']['on-request']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['health-information']['hiu']['on-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
      >[0]
      options: Parameters<
        (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05HealthInformationHiuOnRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['v0.5']['health-information']['hiu']['on-request']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
        >[0]
        options: Parameters<
          (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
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
              (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['health-information'].hiu['on-request'].post(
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

export function getPostV05PatientsFindKey() {
  return ['v0.5', '/v0.5/patients/find', 'POST'] as const
}

export function usePostV05PatientsFind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['find']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['find']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05PatientsFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['patients']['find']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].patients.find.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV05PatientsOnFindKey() {
  return ['v0.5', '/v0.5/patients/on-find', 'POST'] as const
}

export function usePostV05PatientsOnFind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['on-find']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['on-find']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05PatientsOnFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['patients']['on-find']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].patients['on-find'].post(arg.body, arg.options)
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

export function getPostV05SubscriptionRequestsCmInitKey() {
  return ['v0.5', '/v0.5/subscription-requests/cm/init', 'POST'] as const
}

export function usePostV05SubscriptionRequestsCmInit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05SubscriptionRequestsCmInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>[0]
        options: Parameters<
          (typeof client)['v0.5']['subscription-requests']['cm']['init']['post']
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
              (typeof client)['v0.5']['subscription-requests']['cm']['init']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscription-requests']['cm']['init']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['subscription-requests'].cm.init.post(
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

export function getPostV05SubscriptionRequestsHiuNotifyKey() {
  return ['v0.5', '/v0.5/subscription-requests/hiu/notify', 'POST'] as const
}

export function usePostV05SubscriptionRequestsHiuNotify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>[0]
      options: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05SubscriptionRequestsHiuNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']
        >[0]
        options: Parameters<
          (typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']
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
              (typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['subscription-requests'].hiu.notify.post(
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

export function getPostV05SubscriptionRequestsHiuOnInitKey() {
  return ['v0.5', '/v0.5/subscription-requests/hiu/on-init', 'POST'] as const
}

export function usePostV05SubscriptionRequestsHiuOnInit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
      >[0]
      options: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05SubscriptionRequestsHiuOnInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
        >[0]
        options: Parameters<
          (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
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
              (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['subscription-requests'].hiu['on-init'].post(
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

export function getPostV05SubscriptionRequestsHiuOnNotifyKey() {
  return ['v0.5', '/v0.5/subscription-requests/hiu/on-notify', 'POST'] as const
}

export function usePostV05SubscriptionRequestsHiuOnNotify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
      >[0]
      options: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05SubscriptionRequestsHiuOnNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
        >[0]
        options: Parameters<
          (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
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
              (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5']['subscription-requests'].hiu['on-notify'].post(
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

export function getPostV05SubscriptionsHiuNotifyKey() {
  return ['v0.5', '/v0.5/subscriptions/hiu/notify', 'POST'] as const
}

export function usePostV05SubscriptionsHiuNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05SubscriptionsHiuNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].subscriptions.hiu.notify.post(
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

export function getPostV05SubscriptionsHiuOnNotifyKey() {
  return ['v0.5', '/v0.5/subscriptions/hiu/on-notify', 'POST'] as const
}

export function usePostV05SubscriptionsHiuOnNotify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV05SubscriptionsHiuOnNotifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>[0]
        options: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>[1]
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
              (typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['v0.5'].subscriptions.hiu['on-notify'].post(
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
