import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV2AftermarketServicesCertificatesKey() {
  return ['api', '/api/v2/AftermarketServices/Certificates'] as const
}

export function useGetApiV2AftermarketServicesCertificates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AftermarketServices.Certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesCertificatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AftermarketServices.Certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AftermarketServicesCertificates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AftermarketServices.Certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesCertificatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AftermarketServices.Certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AftermarketServicesECUsSerialNumberKey() {
  return ['api', '/api/v2/AftermarketServices/ECUs/{serialNumber}', 'PUT'] as const
}

export function usePutApiV2AftermarketServicesECUsSerialNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.ECUs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AftermarketServicesECUsSerialNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.AftermarketServices.ECUs(params).put(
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

export function getGetApiV2AftermarketServicesEnginesSerialNumberIQACodesKey(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: Parameters<
    ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/AftermarketServices/Engines/{serialNumber}/IQACodes',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV2AftermarketServicesEnginesSerialNumberIQACodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesEnginesSerialNumberIQACodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AftermarketServices.Engines(params).IQACodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AftermarketServicesEnginesSerialNumberIQACodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesEnginesSerialNumberIQACodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AftermarketServices.Engines(params).IQACodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesKey() {
  return ['api', '/api/v2/AftermarketServices/Engines/{serialNumber}/IQACodes', 'PUT'] as const
}

export function usePutApiV2AftermarketServicesEnginesSerialNumberIQACodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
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
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.AftermarketServices.Engines(
          params,
        ).IQACodes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AftermarketServicesEnginesSerialNumberProductionDataKey(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: Parameters<
    ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/AftermarketServices/Engines/{serialNumber}/ProductionData',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV2AftermarketServicesEnginesSerialNumberProductionData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesEnginesSerialNumberProductionDataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AftermarketServices.Engines(params).ProductionData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AftermarketServicesEnginesSerialNumberProductionData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesEnginesSerialNumberProductionDataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AftermarketServices.Engines(params).ProductionData.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AftermarketServicesHelloKey() {
  return ['api', '/api/v2/AftermarketServices/Hello'] as const
}

export function useGetApiV2AftermarketServicesHello<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AftermarketServices.Hello.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesHelloKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AftermarketServices.Hello.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AftermarketServicesHello<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AftermarketServices.Hello.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesHelloKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AftermarketServices.Hello.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AftermarketServicesUserStatusesKey(
  options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AftermarketServices/UserStatuses', keyArgs] as const
}

export function useGetApiV2AftermarketServicesUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesUserStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AftermarketServices.UserStatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AftermarketServicesUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AftermarketServicesUserStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AftermarketServices.UserStatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AftermarketServicesUserStatusesKey() {
  return ['api', '/api/v2/AftermarketServices/UserStatuses', 'PUT'] as const
}

export function usePutApiV2AftermarketServicesUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[0]
      options?: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AftermarketServicesUserStatusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[0]
        options?: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[0]
            options?: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.AftermarketServices.UserStatuses.put(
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

export function getPutApiV2AuthenticatedUsersUserIDTokensKey() {
  return ['api', '/api/v2/AuthenticatedUsers/{UserID}/Tokens', 'PUT'] as const
}

export function usePutApiV2AuthenticatedUsersUserIDTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthenticatedUsers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AuthenticatedUsersUserIDTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']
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
              ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthenticatedUsers(params)
          .Tokens.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2AuthenticationKey() {
  return ['api', '/api/v2/Authentication', 'POST'] as const
}

export function usePostApiV2Authentication<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Authentication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Authentication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Authentication.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthenticationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Authentication.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Authentication.post>[0]
        options?: Parameters<typeof client.api.v2.Authentication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Authentication.post>[0]
            options?: Parameters<typeof client.api.v2.Authentication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Authentication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AuthenticationIsAliveKey() {
  return ['api', '/api/v2/Authentication/IsAlive'] as const
}

export function useGetApiV2AuthenticationIsAlive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Authentication.IsAlive.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthenticationIsAliveKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Authentication.IsAlive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthenticationIsAlive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Authentication.IsAlive.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthenticationIsAliveKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Authentication.IsAlive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2AuthenticationRequestPasswordResetKey() {
  return ['api', '/api/v2/Authentication/RequestPasswordReset', 'POST'] as const
}

export function usePostApiV2AuthenticationRequestPasswordReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthenticationRequestPasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[0]
        options?: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[0]
            options?: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Authentication.RequestPasswordReset.post(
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

export function getPostApiV2AuthenticationResetPaswordKey() {
  return ['api', '/api/v2/Authentication/ResetPasword', 'POST'] as const
}

export function usePostApiV2AuthenticationResetPasword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthenticationResetPaswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[0]
        options?: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[0]
            options?: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Authentication.ResetPasword.post(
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

export function getGetApiV2AuthorizationCategoriesKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCategories', keyArgs] as const
}

export function useGetApiV2AuthorizationCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2AuthorizationCategoriesKey() {
  return ['api', '/api/v2/AuthorizationCategories', 'POST'] as const
}

export function usePostApiV2AuthorizationCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCategories.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCategories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthorizationCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.AuthorizationCategories.post>[0]
        options?: Parameters<typeof client.api.v2.AuthorizationCategories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.AuthorizationCategories.post>[0]
            options?: Parameters<typeof client.api.v2.AuthorizationCategories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.AuthorizationCategories.post(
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

export function getGetApiV2AuthorizationCategoriesUsersKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCategories/Users', keyArgs] as const
}

export function useGetApiV2AuthorizationCategoriesUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCategoriesUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCategories.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationCategoriesUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCategoriesUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCategories.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AuthorizationCategoriesIdKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}', 'PUT'] as const
}

export function usePutApiV2AuthorizationCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AuthorizationCategoriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCategories(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2AuthorizationCategoriesIdKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}', 'DELETE'] as const
}

export function useDeleteApiV2AuthorizationCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AuthorizationCategoriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCategories(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2AuthorizationCategoriesIdUsersUserIDKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}/Users/{userID}', 'POST'] as const
}

export function usePostApiV2AuthorizationCategoriesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthorizationCategoriesIdUsersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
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
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCategories(params)
          .Users(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2AuthorizationCategoriesIdUsersUserIDKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}/Users/{userID}', 'DELETE'] as const
}

export function useDeleteApiV2AuthorizationCategoriesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AuthorizationCategoriesIdUsersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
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
                ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCategories(params)
          .Users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AuthorizationCodeDefinitionsKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCodeDefinitions', keyArgs] as const
}

export function useGetApiV2AuthorizationCodeDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodeDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCodeDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationCodeDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodeDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCodeDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2AuthorizationCodeDefinitionsKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions', 'POST'] as const
}

export function usePostApiV2AuthorizationCodeDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthorizationCodeDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[0]
        options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[0]
            options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.AuthorizationCodeDefinitions.post(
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

export function getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDKey() {
  return [
    'api',
    '/api/v2/AuthorizationCodeDefinitions/{ID}/Categories/{categoryID}',
    'POST',
  ] as const
}

export function usePostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['post']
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
                ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodeDefinitions(params)
          .Categories(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDKey() {
  return [
    'api',
    '/api/v2/AuthorizationCodeDefinitions/{ID}/Categories/{categoryID}',
    'DELETE',
  ] as const
}

export function useDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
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
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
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
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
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
                ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodeDefinitions(params)
          .Categories(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AuthorizationCodeDefinitionsIdKey(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
) {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', params] as const
}

export function useGetApiV2AuthorizationCodeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodeDefinitionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .AuthorizationCodeDefinitions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationCodeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodeDefinitionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .AuthorizationCodeDefinitions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AuthorizationCodeDefinitionsIdKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', 'PUT'] as const
}

export function usePutApiV2AuthorizationCodeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AuthorizationCodeDefinitionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']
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
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodeDefinitions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2AuthorizationCodeDefinitionsIdKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', 'DELETE'] as const
}

export function useDeleteApiV2AuthorizationCodeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AuthorizationCodeDefinitionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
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
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodeDefinitions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AuthorizationCodesKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCodes', keyArgs] as const
}

export function useGetApiV2AuthorizationCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2AuthorizationCodesKey() {
  return ['api', '/api/v2/AuthorizationCodes', 'POST'] as const
}

export function usePostApiV2AuthorizationCodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCodes.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCodes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthorizationCodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.AuthorizationCodes.post>[0]
        options?: Parameters<typeof client.api.v2.AuthorizationCodes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.AuthorizationCodes.post>[0]
            options?: Parameters<typeof client.api.v2.AuthorizationCodes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.AuthorizationCodes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AuthorizationCodesIdKey(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}', params] as const
}

export function useGetApiV2AuthorizationCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.AuthorizationCodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AuthorizationCodesIdKey() {
  return ['api', '/api/v2/AuthorizationCodes/{id}', 'PUT'] as const
}

export function usePutApiV2AuthorizationCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AuthorizationCodesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2AuthorizationCodesIdKey() {
  return ['api', '/api/v2/AuthorizationCodes/{id}', 'DELETE'] as const
}

export function useDeleteApiV2AuthorizationCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AuthorizationCodesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AuthorizationCodesIdContactInformationKey(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}/ContactInformation', params] as const
}

export function useGetApiV2AuthorizationCodesIdContactInformation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodesIdContactInformationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(params)
          .ContactInformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationCodesIdContactInformation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodesIdContactInformationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(params)
          .ContactInformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AuthorizationCodesIdValidateKey(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}/Validate', params] as const
}

export function useGetApiV2AuthorizationCodesIdValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodesIdValidateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(params)
          .Validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationCodesIdValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationCodesIdValidateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(params)
          .Validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AuthorizationContactInformationKey(
  options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationContactInformation', keyArgs] as const
}

export function useGetApiV2AuthorizationContactInformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationContactInformationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AuthorizationContactInformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AuthorizationContactInformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AuthorizationContactInformationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.AuthorizationContactInformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2AuthorizationContactInformationKey() {
  return ['api', '/api/v2/AuthorizationContactInformation', 'POST'] as const
}

export function usePostApiV2AuthorizationContactInformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AuthorizationContactInformationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[0]
        options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[0]
            options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.AuthorizationContactInformation.post(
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

export function getGetApiV2BrandsKey() {
  return ['api', '/api/v2/Brands'] as const
}

export function useGetApiV2Brands<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Brands.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Brands.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2BrandsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Brands.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Brands<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Brands.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Brands.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2BrandsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Brands.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2BundlesKey(options?: Parameters<typeof client.api.v2.Bundles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Bundles', keyArgs] as const
}

export function useGetApiV2Bundles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Bundles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BundlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Bundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Bundles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Bundles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BundlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Bundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2BundlesKey() {
  return ['api', '/api/v2/Bundles', 'POST'] as const
}

export function usePostApiV2Bundles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Bundles.post>[0]
      options?: Parameters<typeof client.api.v2.Bundles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2BundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Bundles.post>[0]
        options?: Parameters<typeof client.api.v2.Bundles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Bundles.post>[0]
            options?: Parameters<typeof client.api.v2.Bundles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Bundles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2BundlesIDKey(params: Parameters<typeof client.api.v2.Bundles>[0]) {
  return ['api', '/api/v2/Bundles/{ID}', params] as const
}

export function useGetApiV2BundlesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BundlesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Bundles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2BundlesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2BundlesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Bundles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2BundlesIDKey() {
  return ['api', '/api/v2/Bundles/{ID}', 'PUT'] as const
}

export function usePutApiV2BundlesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2BundlesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Bundles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2BundlesIDKey() {
  return ['api', '/api/v2/Bundles/{ID}', 'DELETE'] as const
}

export function useDeleteApiV2BundlesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2BundlesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Bundles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ClientsKey(options?: Parameters<typeof client.api.v2.Clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients', keyArgs] as const
}

export function useGetApiV2Clients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Clients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Clients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ClientsClientIDCachedFilesKey(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients/{ClientID}/CachedFiles', params, keyArgs] as const
}

export function useGetApiV2ClientsClientIDCachedFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsClientIDCachedFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Clients(params).CachedFiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ClientsClientIDCachedFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsClientIDCachedFilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Clients(params).CachedFiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ClientsClientIDPackageReportsKey(
  params: Parameters<typeof client.api.v2.Clients>[0],
) {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports', params] as const
}

export function useGetApiV2ClientsClientIDPackageReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsClientIDPackageReportsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .Clients(params)
          .PackageReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ClientsClientIDPackageReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsClientIDPackageReportsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .Clients(params)
          .PackageReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ClientsClientIDPackageReportsKey() {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports', 'PUT'] as const
}

export function usePutApiV2ClientsClientIDPackageReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ClientsClientIDPackageReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .Clients(params)
          .PackageReports.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2ClientsClientIDPackageReportsBatchKey() {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports/Batch', 'PUT'] as const
}

export function usePutApiV2ClientsClientIDPackageReportsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ClientsClientIDPackageReportsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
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
              ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .Clients(params)
          .PackageReports.Batch.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ClientsIDKey(params: Parameters<typeof client.api.v2.Clients>[0]) {
  return ['api', '/api/v2/Clients/{ID}', params] as const
}

export function useGetApiV2ClientsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ClientsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ClientsIDKey() {
  return ['api', '/api/v2/Clients/{ID}', 'PUT'] as const
}

export function usePutApiV2ClientsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ClientsIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Clients(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ClientsIDAvailableUpdateGroupSubscriptionsKey(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients/{ID}/AvailableUpdateGroupSubscriptions', params, keyArgs] as const
}

export function useGetApiV2ClientsIDAvailableUpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsIDAvailableUpdateGroupSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .Clients(params)
          .AvailableUpdateGroupSubscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ClientsIDAvailableUpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsIDAvailableUpdateGroupSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .Clients(params)
          .AvailableUpdateGroupSubscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ClientsIDUpdateGroupSubscriptionsKey(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients/{ID}/UpdateGroupSubscriptions', params, keyArgs] as const
}

export function useGetApiV2ClientsIDUpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsIDUpdateGroupSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .Clients(params)
          .UpdateGroupSubscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ClientsIDUpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ClientsIDUpdateGroupSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .Clients(params)
          .UpdateGroupSubscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ContentDefinitionAttributesBatchKey() {
  return ['api', '/api/v2/ContentDefinitionAttributes/Batch', 'PUT'] as const
}

export function usePutApiV2ContentDefinitionAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ContentDefinitionAttributesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[0]
        options?: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.ContentDefinitionAttributes.Batch.put(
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

export function getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDKey() {
  return [
    'api',
    '/api/v2/ContentDefinitionAttributes/{contentDefinitionAttributeID}',
    'PUT',
  ] as const
}

export function usePutApiV2ContentDefinitionAttributesContentDefinitionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentDefinitionAttributes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDKey() {
  return [
    'api',
    '/api/v2/ContentDefinitionAttributes/{contentDefinitionAttributeID}',
    'DELETE',
  ] as const
}

export function useDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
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
              ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentDefinitionAttributes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentDefinitionsKey(
  options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentDefinitions', keyArgs] as const
}

export function useGetApiV2ContentDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ContentDefinitionsKey() {
  return ['api', '/api/v2/ContentDefinitions', 'POST'] as const
}

export function usePostApiV2ContentDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.ContentDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.ContentDefinitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ContentDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.ContentDefinitions.post>[0]
        options?: Parameters<typeof client.api.v2.ContentDefinitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.ContentDefinitions.post>[0]
            options?: Parameters<typeof client.api.v2.ContentDefinitions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.ContentDefinitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentDefinitionsContentDefinitionIDKey(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}', params, keyArgs] as const
}

export function useGetApiV2ContentDefinitionsContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentDefinitionsContentDefinitionIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentDefinitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentDefinitionsContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentDefinitionsContentDefinitionIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentDefinitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ContentDefinitionsContentDefinitionIDKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}', 'PUT'] as const
}

export function usePutApiV2ContentDefinitionsContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ContentDefinitionsContentDefinitionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentDefinitions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2ContentDefinitionsContentDefinitionIDKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}', 'DELETE'] as const
}

export function useDeleteApiV2ContentDefinitionsContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2ContentDefinitionsContentDefinitionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentDefinitions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentDefinitionsContentDefinitionIDAttributesKey(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV2ContentDefinitionsContentDefinitionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentDefinitionsContentDefinitionIDAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .ContentDefinitions(params)
          .Attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentDefinitionsContentDefinitionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentDefinitionsContentDefinitionIDAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .ContentDefinitions(params)
          .Attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes', 'POST'] as const
}

export function usePostApiV2ContentDefinitionsContentDefinitionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ContentDefinitionsContentDefinitionIDAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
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
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentDefinitions(params)
          .Attributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchKey() {
  return [
    'api',
    '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes/Batch',
    'POST',
  ] as const
}

export function usePostApiV2ContentDefinitionsContentDefinitionIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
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
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentDefinitions(params)
          .Attributes.Batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentReleasesKey(
  options?: Parameters<typeof client.api.v2.ContentReleases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentReleases', keyArgs] as const
}

export function useGetApiV2ContentReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.ContentReleases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentReleasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentReleases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.ContentReleases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentReleasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentReleases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ContentReleasesKey() {
  return ['api', '/api/v2/ContentReleases', 'POST'] as const
}

export function usePostApiV2ContentReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.ContentReleases.post>[0]
      options?: Parameters<typeof client.api.v2.ContentReleases.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ContentReleasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.ContentReleases.post>[0]
        options?: Parameters<typeof client.api.v2.ContentReleases.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.ContentReleases.post>[0]
            options?: Parameters<typeof client.api.v2.ContentReleases.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.ContentReleases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentReleasesContentReleaseIdKey(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
) {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', params] as const
}

export function useGetApiV2ContentReleasesContentReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentReleasesContentReleaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentReleases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentReleasesContentReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentReleasesContentReleaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentReleases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ContentReleasesContentReleaseIdKey() {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', 'PUT'] as const
}

export function usePutApiV2ContentReleasesContentReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ContentReleasesContentReleaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentReleases(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2ContentReleasesContentReleaseIdKey() {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', 'DELETE'] as const
}

export function useDeleteApiV2ContentReleasesContentReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2ContentReleasesContentReleaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentReleases(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2ContentSubmissionAttributesBatchKey() {
  return ['api', '/api/v2/ContentSubmissionAttributes/Batch', 'PUT'] as const
}

export function usePutApiV2ContentSubmissionAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ContentSubmissionAttributesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[0]
        options?: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.ContentSubmissionAttributes.Batch.put(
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

export function getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDKey() {
  return [
    'api',
    '/api/v2/ContentSubmissionAttributes/{contentSubmissionAttributeID}',
    'PUT',
  ] as const
}

export function usePutApiV2ContentSubmissionAttributesContentSubmissionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentSubmissionAttributes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDKey() {
  return [
    'api',
    '/api/v2/ContentSubmissionAttributes/{contentSubmissionAttributeID}',
    'DELETE',
  ] as const
}

export function useDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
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
              ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentSubmissionAttributes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentSubmissionTypesKey(
  options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentSubmissionTypes', keyArgs] as const
}

export function useGetApiV2ContentSubmissionTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentSubmissionTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentSubmissionTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentSubmissionTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ContentSubmissionTypesKey() {
  return ['api', '/api/v2/ContentSubmissionTypes', 'POST'] as const
}

export function usePostApiV2ContentSubmissionTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ContentSubmissionTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[0]
        options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[0]
            options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.ContentSubmissionTypes.post(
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

export function getGetApiV2ContentSubmissionTypesIdKey(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
) {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', params] as const
}

export function useGetApiV2ContentSubmissionTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .ContentSubmissionTypes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentSubmissionTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionTypesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .ContentSubmissionTypes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ContentSubmissionTypesIdKey() {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', 'PUT'] as const
}

export function usePutApiV2ContentSubmissionTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ContentSubmissionTypesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentSubmissionTypes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2ContentSubmissionTypesIdKey() {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', 'DELETE'] as const
}

export function useDeleteApiV2ContentSubmissionTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2ContentSubmissionTypesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentSubmissionTypes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentSubmissionsKey(
  options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentSubmissions', keyArgs] as const
}

export function useGetApiV2ContentSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentSubmissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentSubmissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentSubmissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ContentSubmissionsKey() {
  return ['api', '/api/v2/ContentSubmissions', 'POST'] as const
}

export function usePostApiV2ContentSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissions.post>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ContentSubmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.ContentSubmissions.post>[0]
        options?: Parameters<typeof client.api.v2.ContentSubmissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.ContentSubmissions.post>[0]
            options?: Parameters<typeof client.api.v2.ContentSubmissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.ContentSubmissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentSubmissionsContentSubmissionIDKey(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}', params, keyArgs] as const
}

export function useGetApiV2ContentSubmissionsContentSubmissionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionsContentSubmissionIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentSubmissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentSubmissionsContentSubmissionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionsContentSubmissionIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.ContentSubmissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ContentSubmissionsContentSubmissionIDKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}', 'PUT'] as const
}

export function usePutApiV2ContentSubmissionsContentSubmissionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ContentSubmissionsContentSubmissionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2ContentSubmissionsContentSubmissionIDKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}', 'DELETE'] as const
}

export function useDeleteApiV2ContentSubmissionsContentSubmissionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2ContentSubmissionsContentSubmissionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentSubmissionsContentSubmissionIDAttributesKey(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV2ContentSubmissionsContentSubmissionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionsContentSubmissionIDAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(params)
          .Attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentSubmissionsContentSubmissionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionsContentSubmissionIDAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(params)
          .Attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes', 'POST'] as const
}

export function usePostApiV2ContentSubmissionsContentSubmissionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ContentSubmissionsContentSubmissionIDAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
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
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(params)
          .Attributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchKey() {
  return [
    'api',
    '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes/Batch',
    'POST',
  ] as const
}

export function usePostApiV2ContentSubmissionsContentSubmissionIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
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
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(params)
          .Attributes.Batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ContentSubmissionsContentSubmissionIDStatusKey(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/ContentSubmissions/{contentSubmissionID}/Status',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV2ContentSubmissionsContentSubmissionIDStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionsContentSubmissionIDStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(params)
          .Status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ContentSubmissionsContentSubmissionIDStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ContentSubmissionsContentSubmissionIDStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(params)
          .Status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DealerByCountryKey(
  options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/DealerByCountry', keyArgs] as const
}

export function useGetApiV2DealerByCountry<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DealerByCountryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.DealerByCountry.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DealerByCountry<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DealerByCountryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.DealerByCountry.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DealersKey(options?: Parameters<typeof client.api.v2.Dealers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Dealers', keyArgs] as const
}

export function useGetApiV2Dealers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Dealers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DealersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Dealers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Dealers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Dealers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DealersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Dealers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2DealersDealerCodeKey(
  params: Parameters<typeof client.api.v2.Dealers>[0],
) {
  return ['api', '/api/v2/Dealers/{DealerCode}', params] as const
}

export function useGetApiV2DealersDealerCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Dealers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Dealers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DealersDealerCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Dealers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2DealersDealerCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Dealers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Dealers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2DealersDealerCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Dealers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2FilesKey(options?: Parameters<typeof client.api.v2.Files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Files', keyArgs] as const
}

export function useGetApiV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2FilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2FilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2FilesKey() {
  return ['api', '/api/v2/Files', 'POST'] as const
}

export function usePostApiV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Files.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Files.post>[0]
      options?: Parameters<typeof client.api.v2.Files.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2FilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Files.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Files.post>[0]
        options?: Parameters<typeof client.api.v2.Files.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Files.post>[0]
            options?: Parameters<typeof client.api.v2.Files.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2FilesIDKey(params: Parameters<typeof client.api.v2.Files>[0]) {
  return ['api', '/api/v2/Files/{ID}', params] as const
}

export function useGetApiV2FilesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2FilesIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2FilesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2FilesIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2FilesIDKey() {
  return ['api', '/api/v2/Files/{ID}', 'PUT'] as const
}

export function usePutApiV2FilesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2FilesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Files(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2FilesIDKey() {
  return ['api', '/api/v2/Files/{ID}', 'DELETE'] as const
}

export function useDeleteApiV2FilesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2FilesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Files(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2FilesIDFileContentsKey(
  params: Parameters<typeof client.api.v2.Files>[0],
) {
  return ['api', '/api/v2/Files/{ID}/FileContents', params] as const
}

export function useGetApiV2FilesIDFileContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2FilesIDFileContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Files(params).FileContents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2FilesIDFileContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2FilesIDFileContentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Files(params).FileContents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2FilesIDFileContentsKey() {
  return ['api', '/api/v2/Files/{ID}/FileContents', 'PUT'] as const
}

export function usePutApiV2FilesIDFileContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2FilesIDFileContentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .Files(params)
          .FileContents.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2GlobalImageCategoriesKey(
  options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImageCategories', keyArgs] as const
}

export function useGetApiV2GlobalImageCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImageCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.GlobalImageCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2GlobalImageCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImageCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.GlobalImageCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2GlobalImageCategoriesKey() {
  return ['api', '/api/v2/GlobalImageCategories', 'POST'] as const
}

export function usePostApiV2GlobalImageCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.GlobalImageCategories.post>[0]
      options?: Parameters<typeof client.api.v2.GlobalImageCategories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2GlobalImageCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.GlobalImageCategories.post>[0]
        options?: Parameters<typeof client.api.v2.GlobalImageCategories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.GlobalImageCategories.post>[0]
            options?: Parameters<typeof client.api.v2.GlobalImageCategories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.GlobalImageCategories.post(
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

export function getGetApiV2GlobalImageCategoriesIDKey(
  params: Parameters<typeof client.api.v2.GlobalImageCategories>[0],
) {
  return ['api', '/api/v2/GlobalImageCategories/{ID}', params] as const
}

export function useGetApiV2GlobalImageCategoriesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImageCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImageCategoriesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.GlobalImageCategories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2GlobalImageCategoriesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImageCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImageCategoriesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.GlobalImageCategories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2GlobalImagesKey(
  options?: Parameters<typeof client.api.v2.GlobalImages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImages', keyArgs] as const
}

export function useGetApiV2GlobalImages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.GlobalImages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.GlobalImages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2GlobalImages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.GlobalImages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.GlobalImages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2GlobalImagesKey() {
  return ['api', '/api/v2/GlobalImages', 'POST'] as const
}

export function usePostApiV2GlobalImages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.GlobalImages.post>[0]
      options?: Parameters<typeof client.api.v2.GlobalImages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2GlobalImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.GlobalImages.post>[0]
        options?: Parameters<typeof client.api.v2.GlobalImages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.GlobalImages.post>[0]
            options?: Parameters<typeof client.api.v2.GlobalImages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.GlobalImages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2GlobalImagesIDKey(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
) {
  return ['api', '/api/v2/GlobalImages/{ID}', params] as const
}

export function useGetApiV2GlobalImagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImagesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.GlobalImages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2GlobalImagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImagesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.GlobalImages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2GlobalImagesIDKey() {
  return ['api', '/api/v2/GlobalImages/{ID}', 'PUT'] as const
}

export function usePutApiV2GlobalImagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2GlobalImagesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.GlobalImages(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2GlobalImagesIDKey() {
  return ['api', '/api/v2/GlobalImages/{ID}', 'DELETE'] as const
}

export function useDeleteApiV2GlobalImagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2GlobalImagesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .GlobalImages(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2GlobalImagesIDImageContentsKey(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImages/{ID}/ImageContents', params, keyArgs] as const
}

export function useGetApiV2GlobalImagesIDImageContents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImagesIDImageContentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .GlobalImages(params)
          .ImageContents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2GlobalImagesIDImageContents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GlobalImagesIDImageContentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .GlobalImages(params)
          .ImageContents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2GlobalImagesIDImageContentsKey() {
  return ['api', '/api/v2/GlobalImages/{ID}/ImageContents', 'PUT'] as const
}

export function usePutApiV2GlobalImagesIDImageContents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2GlobalImagesIDImageContentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']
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
              ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .GlobalImages(params)
          .ImageContents.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2LanguagesKey(
  options?: Parameters<typeof client.api.v2.Languages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Languages', keyArgs] as const
}

export function useGetApiV2Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2LanguagesKey() {
  return ['api', '/api/v2/Languages', 'POST'] as const
}

export function usePostApiV2Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Languages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Languages.post>[0]
      options?: Parameters<typeof client.api.v2.Languages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2LanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Languages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Languages.post>[0]
        options?: Parameters<typeof client.api.v2.Languages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Languages.post>[0]
            options?: Parameters<typeof client.api.v2.Languages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Languages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2LanguagesLocaleIDKey(
  params: Parameters<typeof client.api.v2.Languages>[0],
) {
  return ['api', '/api/v2/Languages/{LocaleID}', params] as const
}

export function useGetApiV2LanguagesLocaleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Languages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LanguagesLocaleIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Languages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2LanguagesLocaleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Languages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LanguagesLocaleIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Languages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2LanguagesLocaleIDKey() {
  return ['api', '/api/v2/Languages/{LocaleID}', 'PUT'] as const
}

export function usePutApiV2LanguagesLocaleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2LanguagesLocaleIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Languages(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2LanguagesLocaleIDKey() {
  return ['api', '/api/v2/Languages/{LocaleID}', 'DELETE'] as const
}

export function useDeleteApiV2LanguagesLocaleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2LanguagesLocaleIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Languages(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2LicenseActivationsKey() {
  return ['api', '/api/v2/LicenseActivations', 'POST'] as const
}

export function usePostApiV2LicenseActivations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.LicenseActivations.post>[0]
      options?: Parameters<typeof client.api.v2.LicenseActivations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2LicenseActivationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.LicenseActivations.post>[0]
        options?: Parameters<typeof client.api.v2.LicenseActivations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.LicenseActivations.post>[0]
            options?: Parameters<typeof client.api.v2.LicenseActivations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.LicenseActivations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2LicenseActivationsRegisterEDTLiteKey() {
  return ['api', '/api/v2/LicenseActivations/RegisterEDTLite', 'POST'] as const
}

export function usePostApiV2LicenseActivationsRegisterEDTLite<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[0]
      options?: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2LicenseActivationsRegisterEDTLiteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[0]
        options?: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[0]
            options?: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.LicenseActivations.RegisterEDTLite.post(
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

export function getPutApiV2LicenseActivationsIDKey() {
  return ['api', '/api/v2/LicenseActivations/{ID}', 'PUT'] as const
}

export function usePutApiV2LicenseActivationsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.LicenseActivations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2LicenseActivationsIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .LicenseActivations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2LicenseActivationsIDConfirmKey() {
  return ['api', '/api/v2/LicenseActivations/{ID}/Confirm', 'PUT'] as const
}

export function usePutApiV2LicenseActivationsIDConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.LicenseActivations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2LicenseActivationsIDConfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']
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
              ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .LicenseActivations(params)
          .Confirm.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2LicensesKey(options?: Parameters<typeof client.api.v2.Licenses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Licenses', keyArgs] as const
}

export function useGetApiV2Licenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LicensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Licenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LicensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2LicensesIDKey(params: Parameters<typeof client.api.v2.Licenses>[0]) {
  return ['api', '/api/v2/Licenses/{ID}', params] as const
}

export function useGetApiV2LicensesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Licenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Licenses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LicensesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Licenses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2LicensesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Licenses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Licenses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LicensesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Licenses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2LogsKey(options?: Parameters<typeof client.api.v2.Logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Logs', keyArgs] as const
}

export function useGetApiV2Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2LogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2LogsKey() {
  return ['api', '/api/v2/Logs', 'POST'] as const
}

export function usePostApiV2Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Logs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v2.Logs.post>[0]
      options: Parameters<typeof client.api.v2.Logs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2LogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Logs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v2.Logs.post>[0]
        options: Parameters<typeof client.api.v2.Logs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v2.Logs.post>[0]
            options: Parameters<typeof client.api.v2.Logs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2LogsIDKey(params: Parameters<typeof client.api.v2.Logs>[0]) {
  return ['api', '/api/v2/Logs/{ID}', params] as const
}

export function useGetApiV2LogsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2LogsIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2LogsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2LogsIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2NotificationsKey() {
  return ['api', '/api/v2/Notifications', 'POST'] as const
}

export function usePostApiV2Notifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Notifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Notifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Notifications.post>[0]
      options?: Parameters<typeof client.api.v2.Notifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2NotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Notifications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Notifications.post>[0]
        options?: Parameters<typeof client.api.v2.Notifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Notifications.post>[0]
            options?: Parameters<typeof client.api.v2.Notifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PackageTypesKey(
  options?: Parameters<typeof client.api.v2.PackageTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PackageTypes', keyArgs] as const
}

export function useGetApiV2PackageTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.PackageTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackageTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PackageTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PackageTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.PackageTypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackageTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PackageTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2PackageTypesKey() {
  return ['api', '/api/v2/PackageTypes', 'POST'] as const
}

export function usePostApiV2PackageTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.PackageTypes.post>[0]
      options?: Parameters<typeof client.api.v2.PackageTypes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PackageTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.PackageTypes.post>[0]
        options?: Parameters<typeof client.api.v2.PackageTypes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.PackageTypes.post>[0]
            options?: Parameters<typeof client.api.v2.PackageTypes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.PackageTypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PackageTypesIDKey(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
) {
  return ['api', '/api/v2/PackageTypes/{ID}', params] as const
}

export function useGetApiV2PackageTypesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackageTypesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PackageTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PackageTypesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackageTypesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PackageTypes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2PackageTypesIDKey() {
  return ['api', '/api/v2/PackageTypes/{ID}', 'PUT'] as const
}

export function usePutApiV2PackageTypesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2PackageTypesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.PackageTypes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2PackageTypesIDKey() {
  return ['api', '/api/v2/PackageTypes/{ID}', 'DELETE'] as const
}

export function useDeleteApiV2PackageTypesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2PackageTypesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .PackageTypes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2PackageTypesIdUsersUserIDKey() {
  return ['api', '/api/v2/PackageTypes/{id}/Users/{userID}', 'POST'] as const
}

export function usePostApiV2PackageTypesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PackageTypesIdUsersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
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
              ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .PackageTypes(params)
          .Users(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2PackageTypesIdUsersUserIDKey() {
  return ['api', '/api/v2/PackageTypes/{id}/Users/{userID}', 'DELETE'] as const
}

export function useDeleteApiV2PackageTypesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2PackageTypesIdUsersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .PackageTypes(params)
          .Users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PackageTypetoBundlesKey(
  options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PackageTypetoBundles', keyArgs] as const
}

export function useGetApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackageTypetoBundlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PackageTypetoBundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackageTypetoBundlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PackageTypetoBundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2PackageTypetoBundlesKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'PUT'] as const
}

export function usePutApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[0]
      options?: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2PackageTypetoBundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[0]
        options?: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[0]
            options?: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.PackageTypetoBundles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2PackageTypetoBundlesKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'POST'] as const
}

export function usePostApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[0]
      options?: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PackageTypetoBundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[0]
        options?: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[0]
            options?: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.PackageTypetoBundles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2PackageTypetoBundlesKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'DELETE'] as const
}

export function useDeleteApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[0]
      options: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2PackageTypetoBundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[0]
        options: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[0]
            options: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.PackageTypetoBundles.delete(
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

export function getGetApiV2PackagesKey(options?: Parameters<typeof client.api.v2.Packages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Packages', keyArgs] as const
}

export function useGetApiV2Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2PackagesKey() {
  return ['api', '/api/v2/Packages', 'POST'] as const
}

export function usePostApiV2Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Packages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Packages.post>[0]
      options?: Parameters<typeof client.api.v2.Packages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PackagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Packages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Packages.post>[0]
        options?: Parameters<typeof client.api.v2.Packages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Packages.post>[0]
            options?: Parameters<typeof client.api.v2.Packages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Packages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PackagesIDKey(params: Parameters<typeof client.api.v2.Packages>[0]) {
  return ['api', '/api/v2/Packages/{ID}', params] as const
}

export function useGetApiV2PackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Packages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackagesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Packages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Packages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PackagesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Packages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2PackagesIDKey() {
  return ['api', '/api/v2/Packages/{ID}', 'PUT'] as const
}

export function usePutApiV2PackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2PackagesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Packages(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2PackagesIDKey() {
  return ['api', '/api/v2/Packages/{ID}', 'DELETE'] as const
}

export function useDeleteApiV2PackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2PackagesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Packages(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PermissionsKey(
  options?: Parameters<typeof client.api.v2.Permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Permissions', keyArgs] as const
}

export function useGetApiV2Permissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Permissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2PermissionsKey() {
  return ['api', '/api/v2/Permissions', 'POST'] as const
}

export function usePostApiV2Permissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Permissions.post>[0]
      options?: Parameters<typeof client.api.v2.Permissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Permissions.post>[0]
        options?: Parameters<typeof client.api.v2.Permissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Permissions.post>[0]
            options?: Parameters<typeof client.api.v2.Permissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PermissionsIdKey(
  params: Parameters<typeof client.api.v2.Permissions>[0],
) {
  return ['api', '/api/v2/Permissions/{id}', params] as const
}

export function useGetApiV2PermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PermissionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PermissionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2PermissionsIdKey() {
  return ['api', '/api/v2/Permissions/{id}', 'PUT'] as const
}

export function usePutApiV2PermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2PermissionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Permissions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2PermissionsIdKey() {
  return ['api', '/api/v2/Permissions/{id}', 'DELETE'] as const
}

export function useDeleteApiV2PermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2PermissionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .Permissions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PriorityPackagesKey(
  options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PriorityPackages', keyArgs] as const
}

export function useGetApiV2PriorityPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PriorityPackagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PriorityPackages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PriorityPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PriorityPackagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PriorityPackages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2PriorityPackagesKey() {
  return ['api', '/api/v2/PriorityPackages', 'POST'] as const
}

export function usePostApiV2PriorityPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.PriorityPackages.post>[0]
      options?: Parameters<typeof client.api.v2.PriorityPackages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2PriorityPackagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.PriorityPackages.post>[0]
        options?: Parameters<typeof client.api.v2.PriorityPackages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.PriorityPackages.post>[0]
            options?: Parameters<typeof client.api.v2.PriorityPackages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.PriorityPackages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2PriorityPackagesIDKey(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
) {
  return ['api', '/api/v2/PriorityPackages/{ID}', params] as const
}

export function useGetApiV2PriorityPackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PriorityPackagesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PriorityPackages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2PriorityPackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2PriorityPackagesIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.PriorityPackages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2PriorityPackagesIDKey() {
  return ['api', '/api/v2/PriorityPackages/{ID}', 'DELETE'] as const
}

export function useDeleteApiV2PriorityPackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2PriorityPackagesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .PriorityPackages(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ReleasesKey(options?: Parameters<typeof client.api.v2.Releases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Releases', keyArgs] as const
}

export function useGetApiV2Releases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Releases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReleasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Releases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Releases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Releases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReleasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Releases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ReleasesKey() {
  return ['api', '/api/v2/Releases', 'POST'] as const
}

export function usePostApiV2Releases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Releases.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Releases.post>[0]
      options?: Parameters<typeof client.api.v2.Releases.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ReleasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Releases.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Releases.post>[0]
        options?: Parameters<typeof client.api.v2.Releases.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Releases.post>[0]
            options?: Parameters<typeof client.api.v2.Releases.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Releases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ReleasesReleaseIdKey(
  params: Parameters<typeof client.api.v2.Releases>[0],
) {
  return ['api', '/api/v2/Releases/{ReleaseId}', params] as const
}

export function useGetApiV2ReleasesReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Releases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReleasesReleaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Releases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReleasesReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Releases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReleasesReleaseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Releases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ReleasesReleaseIdBundleBundleIdKey() {
  return ['api', '/api/v2/Releases/{ReleaseId}/Bundle/{BundleId}', 'POST'] as const
}

export function usePostApiV2ReleasesReleaseIdBundleBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ReleasesReleaseIdBundleBundleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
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
              ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .Releases(params)
          .Bundle(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2ReleasesReleaseIdBundleBundleIdKey() {
  return ['api', '/api/v2/Releases/{ReleaseId}/Bundle/{BundleId}', 'DELETE'] as const
}

export function useDeleteApiV2ReleasesReleaseIdBundleBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2ReleasesReleaseIdBundleBundleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .Releases(params)
          .Bundle(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2ReleasesReleaseIdKey() {
  return ['api', '/api/v2/Releases/{releaseId}', 'PUT'] as const
}

export function usePutApiV2ReleasesReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ReleasesReleaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Releases(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ReportingBundleStatusSummaryKey(
  options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/BundleStatusSummary', keyArgs] as const
}

export function useGetApiV2ReportingBundleStatusSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingBundleStatusSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.BundleStatusSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingBundleStatusSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingBundleStatusSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.BundleStatusSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingBundlesInUpdateGroupKey(
  options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/BundlesInUpdateGroup', keyArgs] as const
}

export function useGetApiV2ReportingBundlesInUpdateGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingBundlesInUpdateGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.Reporting.BundlesInUpdateGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingBundlesInUpdateGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingBundlesInUpdateGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.Reporting.BundlesInUpdateGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingClientInfoKey(
  options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/ClientInfo', keyArgs] as const
}

export function useGetApiV2ReportingClientInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingClientInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.ClientInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingClientInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingClientInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.ClientInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingCurrentPackagesInUpdateGroupKey(
  options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/CurrentPackagesInUpdateGroup', keyArgs] as const
}

export function useGetApiV2ReportingCurrentPackagesInUpdateGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingCurrentPackagesInUpdateGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingCurrentPackagesInUpdateGroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingCurrentPackagesInUpdateGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingGetClientKey(
  options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/GetClient', keyArgs] as const
}

export function useGetApiV2ReportingGetClient<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingGetClientKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.GetClient.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingGetClient<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingGetClientKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.GetClient.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingGetSubscriptionsKey(
  options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/GetSubscriptions', keyArgs] as const
}

export function useGetApiV2ReportingGetSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingGetSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.GetSubscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingGetSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingGetSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.GetSubscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingPackageStatusSummaryKey(
  options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/PackageStatusSummary', keyArgs] as const
}

export function useGetApiV2ReportingPackageStatusSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingPackageStatusSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.Reporting.PackageStatusSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingPackageStatusSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingPackageStatusSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.Reporting.PackageStatusSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingRegisteredClientsKey(
  options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/RegisteredClients', keyArgs] as const
}

export function useGetApiV2ReportingRegisteredClients<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingRegisteredClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.RegisteredClients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingRegisteredClients<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingRegisteredClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.RegisteredClients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingUpdateGroupsKey(
  options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/UpdateGroups', keyArgs] as const
}

export function useGetApiV2ReportingUpdateGroups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingUpdateGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.UpdateGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingUpdateGroups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingUpdateGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.UpdateGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ReportingUpdateMetricsKey(
  options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/UpdateMetrics', keyArgs] as const
}

export function useGetApiV2ReportingUpdateMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingUpdateMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.UpdateMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ReportingUpdateMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ReportingUpdateMetricsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Reporting.UpdateMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2RolesKey(options?: Parameters<typeof client.api.v2.Roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles', keyArgs] as const
}

export function useGetApiV2Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2RolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2RolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2RolesKey() {
  return ['api', '/api/v2/Roles', 'POST'] as const
}

export function usePostApiV2Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Roles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Roles.post>[0]
      options?: Parameters<typeof client.api.v2.Roles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2RolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Roles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Roles.post>[0]
        options?: Parameters<typeof client.api.v2.Roles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Roles.post>[0]
            options?: Parameters<typeof client.api.v2.Roles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2RolesIdKey(params: Parameters<typeof client.api.v2.Roles>[0]) {
  return ['api', '/api/v2/Roles/{id}', params] as const
}

export function useGetApiV2RolesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2RolesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2RolesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2RolesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2RolesIdKey() {
  return ['api', '/api/v2/Roles/{id}', 'PUT'] as const
}

export function usePutApiV2RolesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2RolesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Roles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2RolesIdKey() {
  return ['api', '/api/v2/Roles/{id}', 'DELETE'] as const
}

export function useDeleteApiV2RolesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2RolesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Roles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2RolesIdPermissionsKey(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles/{id}/Permissions', params, keyArgs] as const
}

export function useGetApiV2RolesIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2RolesIdPermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Roles(params).Permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2RolesIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2RolesIdPermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Roles(params).Permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2RolesIdPermissionsKey() {
  return ['api', '/api/v2/Roles/{id}/Permissions', 'PUT'] as const
}

export function usePutApiV2RolesIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2RolesIdPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .Roles(params)
          .Permissions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2RolesIdUsersKey(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles/{id}/Users', params, keyArgs] as const
}

export function useGetApiV2RolesIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2RolesIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Roles(params).Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2RolesIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2RolesIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Roles(params).Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2RolesIdUsersKey() {
  return ['api', '/api/v2/Roles/{id}/Users', 'PUT'] as const
}

export function usePutApiV2RolesIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2RolesIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Roles(params).Users.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2StringDefinitionsKey(
  options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringDefinitions', keyArgs] as const
}

export function useGetApiV2StringDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StringDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.StringDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2StringDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StringDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.StringDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2StringDefinitionsBatchKey() {
  return ['api', '/api/v2/StringDefinitions/Batch', 'PUT'] as const
}

export function usePutApiV2StringDefinitionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2StringDefinitionsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[0]
        options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.StringDefinitions.Batch.put(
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

export function getPostApiV2StringDefinitionsBatchKey() {
  return ['api', '/api/v2/StringDefinitions/Batch', 'POST'] as const
}

export function usePostApiV2StringDefinitionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[0]
      options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2StringDefinitionsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[0]
        options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[0]
            options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.StringDefinitions.Batch.post(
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

export function getGetApiV2StringDefinitionsIDKey(
  params: Parameters<typeof client.api.v2.StringDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringDefinitions/{ID}', params, keyArgs] as const
}

export function useGetApiV2StringDefinitionsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StringDefinitionsIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.StringDefinitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2StringDefinitionsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StringDefinitionsIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.StringDefinitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2StringTranslationsKey(
  options?: Parameters<typeof client.api.v2.StringTranslations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringTranslations', keyArgs] as const
}

export function useGetApiV2StringTranslations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.StringTranslations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StringTranslationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.StringTranslations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2StringTranslations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.StringTranslations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StringTranslationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.StringTranslations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2StringTranslationsBatchKey() {
  return ['api', '/api/v2/StringTranslations/Batch', 'PUT'] as const
}

export function usePutApiV2StringTranslationsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2StringTranslationsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[0]
        options?: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.StringTranslations.Batch.put(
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

export function getGetApiV2StringTranslationsStringIdLanguageIdKey(
  params: Parameters<typeof client.api.v2.StringTranslations>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0],
) {
  return ['api', '/api/v2/StringTranslations/{stringId}/{languageId}', params, params2] as const
}

export function useGetApiV2StringTranslationsStringIdLanguageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringTranslations>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StringTranslationsStringIdLanguageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .StringTranslations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2StringTranslationsStringIdLanguageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringTranslations>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StringTranslationsStringIdLanguageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .StringTranslations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2StringTranslationsStringIdLanguageIdKey() {
  return ['api', '/api/v2/StringTranslations/{stringId}/{languageId}', 'PUT'] as const
}

export function usePutApiV2StringTranslationsStringIdLanguageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringTranslations>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2StringTranslationsStringIdLanguageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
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
              ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .StringTranslations(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2TranslationKeysKey(
  options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationKeys', keyArgs] as const
}

export function useGetApiV2TranslationKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2TranslationKeysKey() {
  return ['api', '/api/v2/TranslationKeys', 'POST'] as const
}

export function usePostApiV2TranslationKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.TranslationKeys.post>[0]
      options?: Parameters<typeof client.api.v2.TranslationKeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2TranslationKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.TranslationKeys.post>[0]
        options?: Parameters<typeof client.api.v2.TranslationKeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.TranslationKeys.post>[0]
            options?: Parameters<typeof client.api.v2.TranslationKeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.TranslationKeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2TranslationKeysIDKey(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
) {
  return ['api', '/api/v2/TranslationKeys/{ID}', params] as const
}

export function useGetApiV2TranslationKeysID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationKeysIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationKeys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationKeysID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationKeysIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationKeys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2TranslationKeysIDKey() {
  return ['api', '/api/v2/TranslationKeys/{ID}', 'PUT'] as const
}

export function usePutApiV2TranslationKeysID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2TranslationKeysIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationKeys(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2TranslationRequestsKey(
  options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationRequests', keyArgs] as const
}

export function useGetApiV2TranslationRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationRequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationRequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2TranslationRequestsKey() {
  return ['api', '/api/v2/TranslationRequests', 'POST'] as const
}

export function usePostApiV2TranslationRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.TranslationRequests.post>[0]
      options?: Parameters<typeof client.api.v2.TranslationRequests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2TranslationRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.TranslationRequests.post>[0]
        options?: Parameters<typeof client.api.v2.TranslationRequests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.TranslationRequests.post>[0]
            options?: Parameters<typeof client.api.v2.TranslationRequests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.TranslationRequests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2TranslationRequestsIdKey(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
) {
  return ['api', '/api/v2/TranslationRequests/{Id}', params] as const
}

export function useGetApiV2TranslationRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationRequestsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationRequests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationRequestsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationRequests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2TranslationRequestsIdKey() {
  return ['api', '/api/v2/TranslationRequests/{Id}', 'PUT'] as const
}

export function usePutApiV2TranslationRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2TranslationRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationRequests(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2TranslationRequestsIdStringsKey() {
  return ['api', '/api/v2/TranslationRequests/{Id}/Strings', 'PUT'] as const
}

export function usePutApiV2TranslationRequestsIdStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2TranslationRequestsIdStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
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
              ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationRequests(params)
          .Strings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2TranslationSetAttributesBatchKey() {
  return ['api', '/api/v2/TranslationSetAttributes/Batch', 'PUT'] as const
}

export function usePutApiV2TranslationSetAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2TranslationSetAttributesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[0]
        options?: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.TranslationSetAttributes.Batch.put(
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

export function getPutApiV2TranslationSetAttributesIDKey() {
  return ['api', '/api/v2/TranslationSetAttributes/{ID}', 'PUT'] as const
}

export function usePutApiV2TranslationSetAttributesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSetAttributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2TranslationSetAttributesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationSetAttributes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2TranslationSetAttributesIDKey() {
  return ['api', '/api/v2/TranslationSetAttributes/{ID}', 'DELETE'] as const
}

export function useDeleteApiV2TranslationSetAttributesID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSetAttributes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2TranslationSetAttributesIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[1]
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
              ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationSetAttributes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2TranslationSetsKey(
  options?: Parameters<typeof client.api.v2.TranslationSets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets', keyArgs] as const
}

export function useGetApiV2TranslationSets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.TranslationSets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationSets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationSets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.TranslationSets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationSets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2TranslationSetsIDKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}', params, keyArgs] as const
}

export function useGetApiV2TranslationSetsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationSets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationSetsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.TranslationSets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2TranslationSetsIDKey() {
  return ['api', '/api/v2/TranslationSets/{ID}', 'PUT'] as const
}

export function usePutApiV2TranslationSetsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2TranslationSetsIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2TranslationSetsIDAttributesKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes', params, keyArgs] as const
}

export function useGetApiV2TranslationSetsIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationSetsIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2TranslationSetsIDAttributesKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes', 'POST'] as const
}

export function usePostApiV2TranslationSetsIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2TranslationSetsIDAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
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
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Attributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2TranslationSetsIDAttributesBatchKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes/Batch', 'POST'] as const
}

export function usePostApiV2TranslationSetsIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2TranslationSetsIDAttributesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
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
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Attributes.Batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2TranslationSetsIDSourceStringsKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/SourceStrings', params, keyArgs] as const
}

export function useGetApiV2TranslationSetsIDSourceStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDSourceStringsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .SourceStrings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationSetsIDSourceStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDSourceStringsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .SourceStrings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2TranslationSetsIDStatisticsKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
) {
  return ['api', '/api/v2/TranslationSets/{ID}/Statistics', params] as const
}

export function useGetApiV2TranslationSetsIDStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationSetsIDStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2TranslationSetsIDStringsKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/Strings', params, keyArgs] as const
}

export function useGetApiV2TranslationSetsIDStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDStringsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Strings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2TranslationSetsIDStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2TranslationSetsIDStringsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Strings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2TranslationSetsIDStringsKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Strings', 'PUT'] as const
}

export function usePutApiV2TranslationSetsIDStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2TranslationSetsIDStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .TranslationSets(params)
          .Strings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UpdateGroupClientRelationshipsKey(
  options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroupClientRelationships', keyArgs] as const
}

export function useGetApiV2UpdateGroupClientRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupClientRelationshipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.UpdateGroupClientRelationships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UpdateGroupClientRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupClientRelationshipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v2.UpdateGroupClientRelationships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2UpdateGroupClientRelationshipsKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships', 'PUT'] as const
}

export function usePutApiV2UpdateGroupClientRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[0]
      options: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2UpdateGroupClientRelationshipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[0]
        options: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[0]
            options: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.UpdateGroupClientRelationships.put(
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

export function getPostApiV2UpdateGroupClientRelationshipsKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships', 'POST'] as const
}

export function usePostApiV2UpdateGroupClientRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2UpdateGroupClientRelationshipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[0]
        options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.UpdateGroupClientRelationships.post(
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

export function getGetApiV2UpdateGroupClientRelationshipsRelationshipIDKey(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
) {
  return ['api', '/api/v2/UpdateGroupClientRelationships/{RelationshipID}', params] as const
}

export function useGetApiV2UpdateGroupClientRelationshipsRelationshipID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupClientRelationshipsRelationshipIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .UpdateGroupClientRelationships(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UpdateGroupClientRelationshipsRelationshipID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupClientRelationshipsRelationshipIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .UpdateGroupClientRelationships(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2UpdateGroupClientRelationshipsRelationshipIDKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships/{RelationshipID}', 'PUT'] as const
}

export function usePutApiV2UpdateGroupClientRelationshipsRelationshipID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2UpdateGroupClientRelationshipsRelationshipIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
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
              ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .UpdateGroupClientRelationships(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UpdateGroupSubscriptionsKey(
  options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroupSubscriptions', keyArgs] as const
}

export function useGetApiV2UpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateGroupSubscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateGroupSubscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2UpdateGroupSubscriptionsKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions', 'POST'] as const
}

export function usePostApiV2UpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2UpdateGroupSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[0]
        options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.UpdateGroupSubscriptions.post(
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

export function getPutApiV2UpdateGroupSubscriptionsBatchKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/Batch', 'PUT'] as const
}

export function usePutApiV2UpdateGroupSubscriptionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2UpdateGroupSubscriptionsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[0]
        options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.UpdateGroupSubscriptions.Batch.put(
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

export function getPostApiV2UpdateGroupSubscriptionsBatchKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/Batch', 'POST'] as const
}

export function usePostApiV2UpdateGroupSubscriptionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2UpdateGroupSubscriptionsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[0]
        options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.UpdateGroupSubscriptions.Batch.post(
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

export function getGetApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDKey(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
) {
  return ['api', '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}', params] as const
}

export function useGetApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .UpdateGroupSubscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .UpdateGroupSubscriptions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}', 'PUT'] as const
}

export function usePutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .UpdateGroupSubscriptions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}', 'DELETE'] as const
}

export function useDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[1]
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
              ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .UpdateGroupSubscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UpdateGroupsKey(
  options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroups', keyArgs] as const
}

export function useGetApiV2UpdateGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UpdateGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2UpdateGroupsKey() {
  return ['api', '/api/v2/UpdateGroups', 'POST'] as const
}

export function usePostApiV2UpdateGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.UpdateGroups.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2UpdateGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.UpdateGroups.post>[0]
        options?: Parameters<typeof client.api.v2.UpdateGroups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.UpdateGroups.post>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.UpdateGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UpdateGroupsIDKey(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
) {
  return ['api', '/api/v2/UpdateGroups/{ID}', params] as const
}

export function useGetApiV2UpdateGroupsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupsIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UpdateGroupsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupsIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2UpdateGroupsIDKey() {
  return ['api', '/api/v2/UpdateGroups/{ID}', 'PUT'] as const
}

export function usePutApiV2UpdateGroupsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2UpdateGroupsIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.UpdateGroups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2UpdateGroupsIDKey() {
  return ['api', '/api/v2/UpdateGroups/{ID}', 'DELETE'] as const
}

export function useDeleteApiV2UpdateGroupsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2UpdateGroupsIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .UpdateGroups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UpdateGroupsIDBundlesKey(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroups/{ID}/Bundles', params, keyArgs] as const
}

export function useGetApiV2UpdateGroupsIDBundles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupsIDBundlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateGroups(params).Bundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UpdateGroupsIDBundles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateGroupsIDBundlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateGroups(params).Bundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2UpdateGroupsIdUsersUserIDKey() {
  return ['api', '/api/v2/UpdateGroups/{id}/Users/{userID}', 'POST'] as const
}

export function usePostApiV2UpdateGroupsIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2UpdateGroupsIdUsersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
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
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .UpdateGroups(params)
          .Users(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2UpdateGroupsIdUsersUserIDKey() {
  return ['api', '/api/v2/UpdateGroups/{id}/Users/{userID}', 'DELETE'] as const
}

export function useDeleteApiV2UpdateGroupsIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2UpdateGroupsIdUsersUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .UpdateGroups(params)
          .Users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UpdateSystemKey(
  options: Parameters<typeof client.api.v2.UpdateSystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateSystem', keyArgs] as const
}

export function useGetApiV2UpdateSystem<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.UpdateSystem.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateSystemKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateSystem.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UpdateSystem<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v2.UpdateSystem.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UpdateSystemKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UpdateSystem.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2UserContentDefinitionsKey(
  options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UserContentDefinitions', keyArgs] as const
}

export function useGetApiV2UserContentDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UserContentDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UserContentDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UserContentDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UserContentDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.UserContentDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2UserContentDefinitionsKey() {
  return ['api', '/api/v2/UserContentDefinitions', 'POST'] as const
}

export function usePostApiV2UserContentDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.UserContentDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.UserContentDefinitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2UserContentDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.UserContentDefinitions.post>[0]
        options?: Parameters<typeof client.api.v2.UserContentDefinitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.UserContentDefinitions.post>[0]
            options?: Parameters<typeof client.api.v2.UserContentDefinitions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.UserContentDefinitions.post(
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

export function getGetApiV2UserContentDefinitionsUserContentDefinitionIDKey(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
) {
  return ['api', '/api/v2/UserContentDefinitions/{userContentDefinitionID}', params] as const
}

export function useGetApiV2UserContentDefinitionsUserContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UserContentDefinitionsUserContentDefinitionIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .UserContentDefinitions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UserContentDefinitionsUserContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UserContentDefinitionsUserContentDefinitionIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .UserContentDefinitions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDKey() {
  return ['api', '/api/v2/UserContentDefinitions/{userContentDefinitionID}', 'DELETE'] as const
}

export function useDeleteApiV2UserContentDefinitionsUserContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .UserContentDefinitions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UsersKey(options?: Parameters<typeof client.api.v2.Users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users', keyArgs] as const
}

export function useGetApiV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2UsersKey() {
  return ['api', '/api/v2/Users', 'POST'] as const
}

export function usePostApiV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Users.post>[0]
      options?: Parameters<typeof client.api.v2.Users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Users.post>[0]
        options?: Parameters<typeof client.api.v2.Users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Users.post>[0]
            options?: Parameters<typeof client.api.v2.Users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UsersCurrentKey() {
  return ['api', '/api/v2/Users/Current'] as const
}

export function useGetApiV2UsersCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Users.Current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2UsersCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users.Current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UsersCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Users.Current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2UsersCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users.Current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2UsersCurrentKey() {
  return ['api', '/api/v2/Users/Current', 'PUT'] as const
}

export function usePutApiV2UsersCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Users.Current.put>[0]
      options?: Parameters<typeof client.api.v2.Users.Current.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2UsersCurrentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Users.Current.put>[0]
        options?: Parameters<typeof client.api.v2.Users.Current.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Users.Current.put>[0]
            options?: Parameters<typeof client.api.v2.Users.Current.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Users.Current.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UsersCurrentPermissionsKey(
  options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/Current/Permissions', keyArgs] as const
}

export function useGetApiV2UsersCurrentPermissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersCurrentPermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users.Current.Permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UsersCurrentPermissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersCurrentPermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users.Current.Permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2UsersCurrentRolesKey(
  options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/Current/Roles', keyArgs] as const
}

export function useGetApiV2UsersCurrentRoles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersCurrentRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users.Current.Roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UsersCurrentRoles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersCurrentRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users.Current.Roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2UsersIdKey(params: Parameters<typeof client.api.v2.Users>[0]) {
  return ['api', '/api/v2/Users/{id}', params] as const
}

export function useGetApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2UsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2UsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2UsersIdKey() {
  return ['api', '/api/v2/Users/{id}', 'PUT'] as const
}

export function usePutApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2UsersIdKey() {
  return ['api', '/api/v2/Users/{id}', 'DELETE'] as const
}

export function useDeleteApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2UsersIdPermissionsKey(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/{id}/Permissions', params, keyArgs] as const
}

export function useGetApiV2UsersIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersIdPermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users(params).Permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UsersIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersIdPermissionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users(params).Permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2UsersIdRolesKey(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/{id}/Roles', params, keyArgs] as const
}

export function useGetApiV2UsersIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersIdRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users(params).Roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2UsersIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2UsersIdRolesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Users(params).Roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2UsersIdRolesKey() {
  return ['api', '/api/v2/Users/{id}/Roles', 'PUT'] as const
}

export function usePutApiV2UsersIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2UsersIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Users(params).Roles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2VoucherHistoryKey(
  options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/VoucherHistory', keyArgs] as const
}

export function useGetApiV2VoucherHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VoucherHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.VoucherHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2VoucherHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VoucherHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.VoucherHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2VouchersKey(options?: Parameters<typeof client.api.v2.Vouchers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers', keyArgs] as const
}

export function useGetApiV2Vouchers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Vouchers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VouchersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Vouchers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Vouchers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.Vouchers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VouchersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Vouchers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2VouchersKey() {
  return ['api', '/api/v2/Vouchers', 'POST'] as const
}

export function usePostApiV2Vouchers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.Vouchers.post>[0]
      options?: Parameters<typeof client.api.v2.Vouchers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2VouchersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.Vouchers.post>[0]
        options?: Parameters<typeof client.api.v2.Vouchers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.Vouchers.post>[0]
            options?: Parameters<typeof client.api.v2.Vouchers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Vouchers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2VouchersVoucherCodeKey(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers/{VoucherCode}', params, keyArgs] as const
}

export function useGetApiV2VouchersVoucherCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VouchersVoucherCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Vouchers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2VouchersVoucherCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VouchersVoucherCodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.Vouchers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2VouchersVoucherCodeKey() {
  return ['api', '/api/v2/Vouchers/{VoucherCode}', 'PUT'] as const
}

export function usePutApiV2VouchersVoucherCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2VouchersVoucherCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Vouchers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2VouchersVoucherCodeKey() {
  return ['api', '/api/v2/Vouchers/{VoucherCode}', 'DELETE'] as const
}

export function useDeleteApiV2VouchersVoucherCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2VouchersVoucherCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.Vouchers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2VouchersVoucherCodeVoucherHistoryKey(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers/{VoucherCode}/VoucherHistory', params, keyArgs] as const
}

export function useGetApiV2VouchersVoucherCodeVoucherHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VouchersVoucherCodeVoucherHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .Vouchers(params)
          .VoucherHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2VouchersVoucherCodeVoucherHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2VouchersVoucherCodeVoucherHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .Vouchers(params)
          .VoucherHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ActivitiesKey(
  options?: Parameters<typeof client.api.v2.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activities', keyArgs] as const
}

export function useGetApiV2Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2ActivitiesKey() {
  return ['api', '/api/v2/activities', 'POST'] as const
}

export function usePostApiV2Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.activities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.activities.post>[0]
      options?: Parameters<typeof client.api.v2.activities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2ActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.activities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.activities.post>[0]
        options?: Parameters<typeof client.api.v2.activities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.activities.post>[0]
            options?: Parameters<typeof client.api.v2.activities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.activities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ActivitiesActivityIDKey(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activities/{activityID}', params, keyArgs] as const
}

export function useGetApiV2ActivitiesActivityID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivitiesActivityIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ActivitiesActivityID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivitiesActivityIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ActivitiesActivityIDKey() {
  return ['api', '/api/v2/activities/{activityID}', 'PUT'] as const
}

export function usePutApiV2ActivitiesActivityID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ActivitiesActivityIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.activities(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2ActivitiesActivityIDKey() {
  return ['api', '/api/v2/activities/{activityID}', 'DELETE'] as const
}

export function useDeleteApiV2ActivitiesActivityID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2ActivitiesActivityIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.activities(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ActivityRunsKey(
  options?: Parameters<typeof client.api.v2.activityRuns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activityRuns', keyArgs] as const
}

export function useGetApiV2ActivityRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.activityRuns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivityRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activityRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ActivityRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.activityRuns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivityRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activityRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2ActivityRunsActivityRunIDKey(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
) {
  return ['api', '/api/v2/activityRuns/{activityRunID}', params] as const
}

export function useGetApiV2ActivityRunsActivityRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivityRunsActivityRunIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activityRuns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ActivityRunsActivityRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivityRunsActivityRunIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activityRuns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ActivityRunsActivityRunIDKey() {
  return ['api', '/api/v2/activityRuns/{activityRunID}', 'PUT'] as const
}

export function usePutApiV2ActivityRunsActivityRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ActivityRunsActivityRunIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.activityRuns(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2ActivityRunsActivityRunIDStatusKey(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
) {
  return ['api', '/api/v2/activityRuns/{activityRunID}/status', params] as const
}

export function useGetApiV2ActivityRunsActivityRunIDStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivityRunsActivityRunIDStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activityRuns(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2ActivityRunsActivityRunIDStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2ActivityRunsActivityRunIDStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.activityRuns(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2ActivityRunsActivityRunIDStatusKey() {
  return ['api', '/api/v2/activityRuns/{activityRunID}/status', 'PUT'] as const
}

export function usePutApiV2ActivityRunsActivityRunIDStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2ActivityRunsActivityRunIDStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .activityRuns(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AgentsKey(options?: Parameters<typeof client.api.v2.agents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/agents', keyArgs] as const
}

export function useGetApiV2Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2AgentsKey() {
  return ['api', '/api/v2/agents', 'POST'] as const
}

export function usePostApiV2Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.agents.post>[0]
      options?: Parameters<typeof client.api.v2.agents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2AgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.agents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.agents.post>[0]
        options?: Parameters<typeof client.api.v2.agents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.agents.post>[0]
            options?: Parameters<typeof client.api.v2.agents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.agents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AgentsCurrentKey() {
  return ['api', '/api/v2/agents/Current'] as const
}

export function useGetApiV2AgentsCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.agents.Current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2AgentsCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents.Current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AgentsCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.agents.Current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV2AgentsCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents.Current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AgentsCurrentActivityRunKey() {
  return ['api', '/api/v2/agents/Current/ActivityRun'] as const
}

export function useGetApiV2AgentsCurrentActivityRun<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.agents.Current.ActivityRun.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AgentsCurrentActivityRunKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents.Current.ActivityRun.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AgentsCurrentActivityRun<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.agents.Current.ActivityRun.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AgentsCurrentActivityRunKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents.Current.ActivityRun.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2AgentsAgentIDKey(params: Parameters<typeof client.api.v2.agents>[0]) {
  return ['api', '/api/v2/agents/{agentID}', params] as const
}

export function useGetApiV2AgentsAgentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AgentsAgentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AgentsAgentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AgentsAgentIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AgentsAgentIDKey() {
  return ['api', '/api/v2/agents/{agentID}', 'PUT'] as const
}

export function usePutApiV2AgentsAgentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AgentsAgentIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.agents(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2AgentsAgentIDKey() {
  return ['api', '/api/v2/agents/{agentID}', 'DELETE'] as const
}

export function useDeleteApiV2AgentsAgentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2AgentsAgentIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.agents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2AgentsAgentIDActivityRunKey(
  params: Parameters<typeof client.api.v2.agents>[0],
) {
  return ['api', '/api/v2/agents/{agentID}/ActivityRun', params] as const
}

export function useGetApiV2AgentsAgentIDActivityRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AgentsAgentIDActivityRunKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents(params).ActivityRun.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2AgentsAgentIDActivityRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2AgentsAgentIDActivityRunKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.agents(params).ActivityRun.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2AgentsAgentIDActivityRunKey() {
  return ['api', '/api/v2/agents/{agentID}/ActivityRun', 'PUT'] as const
}

export function usePutApiV2AgentsAgentIDActivityRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AgentsAgentIDActivityRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .agents(params)
          .ActivityRun.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV2AgentsAgentIDStatusKey() {
  return ['api', '/api/v2/agents/{agentID}/Status', 'PUT'] as const
}

export function usePutApiV2AgentsAgentIDStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2AgentsAgentIDStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.agents(params).Status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2JobRunsKey(options?: Parameters<typeof client.api.v2.jobRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobRuns', keyArgs] as const
}

export function useGetApiV2JobRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.jobRuns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2JobRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.jobRuns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2JobRunsKey() {
  return ['api', '/api/v2/jobRuns', 'POST'] as const
}

export function usePostApiV2JobRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.jobRuns.post>[0]
      options?: Parameters<typeof client.api.v2.jobRuns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2JobRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.jobRuns.post>[0]
        options?: Parameters<typeof client.api.v2.jobRuns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.jobRuns.post>[0]
            options?: Parameters<typeof client.api.v2.jobRuns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.jobRuns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2JobRunsJobRunIDKey(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobRuns/{jobRunID}', params, keyArgs] as const
}

export function useGetApiV2JobRunsJobRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobRunsJobRunIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobRuns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2JobRunsJobRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobRunsJobRunIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobRuns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2JobRunsJobRunIDKey() {
  return ['api', '/api/v2/jobRuns/{jobRunID}', 'PUT'] as const
}

export function usePutApiV2JobRunsJobRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2JobRunsJobRunIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.jobRuns(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2JobRunsJobRunIDKey() {
  return ['api', '/api/v2/jobRuns/{jobRunID}', 'DELETE'] as const
}

export function useDeleteApiV2JobRunsJobRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2JobRunsJobRunIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.jobRuns(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2JobsKey(options?: Parameters<typeof client.api.v2.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobs', keyArgs] as const
}

export function useGetApiV2Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2JobsKey() {
  return ['api', '/api/v2/jobs', 'POST'] as const
}

export function usePostApiV2Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.jobs.post>[0]
      options?: Parameters<typeof client.api.v2.jobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2JobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.jobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.jobs.post>[0]
        options?: Parameters<typeof client.api.v2.jobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.jobs.post>[0]
            options?: Parameters<typeof client.api.v2.jobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2JobsJobIDKey(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobs/{jobID}', params, keyArgs] as const
}

export function useGetApiV2JobsJobID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobsJobIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2JobsJobID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2JobsJobIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2JobsJobIDKey() {
  return ['api', '/api/v2/jobs/{jobID}', 'PUT'] as const
}

export function usePutApiV2JobsJobID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2JobsJobIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.jobs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV2JobsJobIDKey() {
  return ['api', '/api/v2/jobs/{jobID}', 'DELETE'] as const
}

export function useDeleteApiV2JobsJobID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV2JobsJobIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.jobs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2StepsKey(options?: Parameters<typeof client.api.v2.steps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/steps', keyArgs] as const
}

export function useGetApiV2Steps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.steps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StepsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.steps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Steps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.steps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StepsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.steps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2StepsKey() {
  return ['api', '/api/v2/steps', 'POST'] as const
}

export function usePostApiV2Steps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.steps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v2.steps.post>[0]
      options?: Parameters<typeof client.api.v2.steps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2StepsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v2.steps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v2.steps.post>[0]
        options?: Parameters<typeof client.api.v2.steps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v2.steps.post>[0]
            options?: Parameters<typeof client.api.v2.steps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.steps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2StepsStepIDKey(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/steps/{stepID}', params, keyArgs] as const
}

export function useGetApiV2StepsStepID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StepsStepIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.steps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2StepsStepID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2StepsStepIDKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.steps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2StepsStepIDKey() {
  return ['api', '/api/v2/steps/{stepID}', 'PUT'] as const
}

export function usePutApiV2StepsStepID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV2StepsStepIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2.steps(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
