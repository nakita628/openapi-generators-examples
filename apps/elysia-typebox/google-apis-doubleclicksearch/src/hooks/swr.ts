import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDoubleclicksearchKey() {
  return ['doubleclicksearch'] as const
}

export function getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionKey(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
    >['conversion']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'doubleclicksearch',
    '/doubleclicksearch/v2/agency/{agencyId}/advertiser/{advertiserId}/engine/{engineAccountId}/conversion',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
        >['conversion']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
              >['engine']
            >['conversion']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
      >['conversion']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
              >['engine']
            >['conversion']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .agency(params)
          .advertiser(params2)
          .engine(params3)
          .conversion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
        >['conversion']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
              >['engine']
            >['conversion']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
      >['conversion']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionKey(
            params,
            params2,
            params3,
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
              ReturnType<
                ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
              >['engine']
            >['conversion']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .agency(params)
          .advertiser(params2)
          .engine(params3)
          .conversion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingKey(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
) {
  return [
    'doubleclicksearch',
    '/doubleclicksearch/v2/agency/{agencyId}/advertiser/{advertiserId}/idmapping',
    params,
    params2,
  ] as const
}

export function useGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['idmapping']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
            >['idmapping']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
      >['idmapping']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
            >['idmapping']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .agency(params)
          .advertiser(params2)
          .idmapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['idmapping']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
            >['idmapping']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
      >['idmapping']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
            >['idmapping']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .agency(params)
          .advertiser(params2)
          .idmapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsKey(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
) {
  return [
    'doubleclicksearch',
    '/doubleclicksearch/v2/agency/{agencyId}/advertiser/{advertiserId}/savedcolumns',
    params,
    params2,
  ] as const
}

export function useGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['savedcolumns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
            >['savedcolumns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
      >['savedcolumns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsKey(
            params,
            params2,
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
              ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
            >['savedcolumns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .agency(params)
          .advertiser(params2)
          .savedcolumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['savedcolumns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.agency>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
            >['savedcolumns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
      >['savedcolumns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsKey(
            params,
            params2,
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
              ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
            >['savedcolumns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .agency(params)
          .advertiser(params2)
          .savedcolumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDoubleclicksearchV2ConversionKey() {
  return ['doubleclicksearch', '/doubleclicksearch/v2/conversion', 'PUT'] as const
}

export function usePutDoubleclicksearchV2Conversion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDoubleclicksearchV2ConversionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[0]
        options?: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[0]
            options?: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.doubleclicksearch.v2.conversion.put(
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

export function getPostDoubleclicksearchV2ConversionKey() {
  return ['doubleclicksearch', '/doubleclicksearch/v2/conversion', 'POST'] as const
}

export function usePostDoubleclicksearchV2Conversion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDoubleclicksearchV2ConversionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[0]
        options?: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[0]
            options?: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.doubleclicksearch.v2.conversion.post(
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

export function getPostDoubleclicksearchV2ConversionUpdateAvailabilityKey() {
  return [
    'doubleclicksearch',
    '/doubleclicksearch/v2/conversion/updateAvailability',
    'POST',
  ] as const
}

export function usePostDoubleclicksearchV2ConversionUpdateAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDoubleclicksearchV2ConversionUpdateAvailabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>[0]
        options?: Parameters<
          typeof client.doubleclicksearch.v2.conversion.updateAvailability.post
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
              typeof client.doubleclicksearch.v2.conversion.updateAvailability.post
            >[0]
            options?: Parameters<
              typeof client.doubleclicksearch.v2.conversion.updateAvailability.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.doubleclicksearch.v2.conversion.updateAvailability.post(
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

export function getGetDoubleclicksearchV2CustomerCustomerIdConversionKey(
  params: Parameters<typeof client.doubleclicksearch.v2.customer>[0],
  options: Parameters<
    ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'doubleclicksearch',
    '/doubleclicksearch/v2/customer/{customerId}/conversion',
    params,
    keyArgs,
  ] as const
}

export function useGetDoubleclicksearchV2CustomerCustomerIdConversion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2CustomerCustomerIdConversionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .customer(params)
          .conversion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDoubleclicksearchV2CustomerCustomerIdConversion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.customer>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2CustomerCustomerIdConversionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .customer(params)
          .conversion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDoubleclicksearchV2ReportsKey() {
  return ['doubleclicksearch', '/doubleclicksearch/v2/reports', 'POST'] as const
}

export function usePostDoubleclicksearchV2Reports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.reports.post>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.reports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDoubleclicksearchV2ReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.doubleclicksearch.v2.reports.post>[0]
        options?: Parameters<typeof client.doubleclicksearch.v2.reports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.doubleclicksearch.v2.reports.post>[0]
            options?: Parameters<typeof client.doubleclicksearch.v2.reports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.doubleclicksearch.v2.reports.post(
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

export function getPostDoubleclicksearchV2ReportsGenerateKey() {
  return ['doubleclicksearch', '/doubleclicksearch/v2/reports/generate', 'POST'] as const
}

export function usePostDoubleclicksearchV2ReportsGenerate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.generate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.generate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDoubleclicksearchV2ReportsGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.generate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[0]
        options?: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[0]
            options?: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.doubleclicksearch.v2.reports.generate.post(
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

export function getGetDoubleclicksearchV2ReportsReportIdKey(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
) {
  return ['doubleclicksearch', '/doubleclicksearch/v2/reports/{reportId}', params] as const
}

export function useGetDoubleclicksearchV2ReportsReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2ReportsReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2.reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDoubleclicksearchV2ReportsReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2ReportsReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2.reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDoubleclicksearchV2ReportsReportIdFilesReportFragmentKey(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>[0],
) {
  return [
    'doubleclicksearch',
    '/doubleclicksearch/v2/reports/{reportId}/files/{reportFragment}',
    params,
    params2,
  ] as const
}

export function useGetDoubleclicksearchV2ReportsReportIdFilesReportFragment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2ReportsReportIdFilesReportFragmentKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .reports(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDoubleclicksearchV2ReportsReportIdFilesReportFragment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDoubleclicksearchV2ReportsReportIdFilesReportFragmentKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.doubleclicksearch.v2
          .reports(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
