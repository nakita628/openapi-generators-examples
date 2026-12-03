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

export function getDoubleclicksearchKey() {
  return ['doubleclicksearch'] as const
}

export function getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionQueryKey(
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

export function getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
        >['conversion']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
    >['conversion']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionQueryKey
    >
  >({
    queryKey:
      getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.doubleclicksearch.v2
        .agency(params)
        .advertiser(params2)
        .engine(params3)
        .conversion.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
        >['conversion']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
      >['conversion']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversion<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
        >['conversion']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']>['engine']
      >['conversion']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingQueryKey(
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

export function getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['idmapping']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
    >['idmapping']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingQueryKey>
  >({
    queryKey: getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.doubleclicksearch.v2
        .agency(params)
        .advertiser(params2)
        .idmapping.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmapping<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['idmapping']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
      >['idmapping']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmapping<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['idmapping']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
      >['idmapping']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsQueryKey(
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

export function getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['savedcolumns']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
    >['savedcolumns']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsQueryKey
    >
  >({
    queryKey: getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.doubleclicksearch.v2
        .agency(params)
        .advertiser(params2)
        .savedcolumns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['savedcolumns']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
      >['savedcolumns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
        >['savedcolumns']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.doubleclicksearch.v2.agency>['advertiser']
      >['savedcolumns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDoubleclicksearchV2ConversionMutationKey() {
  return ['doubleclicksearch', '/doubleclicksearch/v2/conversion', 'PUT'] as const
}

export function getPutDoubleclicksearchV2ConversionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDoubleclicksearchV2ConversionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.doubleclicksearch.v2.conversion.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDoubleclicksearchV2Conversion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[0]
          options?: Parameters<typeof client.doubleclicksearch.v2.conversion.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDoubleclicksearchV2ConversionMutationOptions<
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

export function getPostDoubleclicksearchV2ConversionMutationKey() {
  return ['doubleclicksearch', '/doubleclicksearch/v2/conversion', 'POST'] as const
}

export function getPostDoubleclicksearchV2ConversionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDoubleclicksearchV2ConversionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.doubleclicksearch.v2.conversion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDoubleclicksearchV2Conversion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[0]
          options?: Parameters<typeof client.doubleclicksearch.v2.conversion.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDoubleclicksearchV2ConversionMutationOptions<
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

export function getPostDoubleclicksearchV2ConversionUpdateAvailabilityMutationKey() {
  return [
    'doubleclicksearch',
    '/doubleclicksearch/v2/conversion/updateAvailability',
    'POST',
  ] as const
}

export function getPostDoubleclicksearchV2ConversionUpdateAvailabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDoubleclicksearchV2ConversionUpdateAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.doubleclicksearch.v2.conversion.updateAvailability.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDoubleclicksearchV2ConversionUpdateAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>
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
            ReturnType<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.doubleclicksearch.v2.conversion.updateAvailability.post>[0]
          options?: Parameters<
            typeof client.doubleclicksearch.v2.conversion.updateAvailability.post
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
  const mutationDefaults = getPostDoubleclicksearchV2ConversionUpdateAvailabilityMutationOptions<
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

export function getDoubleclicksearchV2CustomerCustomerIdConversionQueryKey(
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

export function getDoubleclicksearchV2CustomerCustomerIdConversionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.customer>[0],
  options: Parameters<
    ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDoubleclicksearchV2CustomerCustomerIdConversionQueryKey>
  >({
    queryKey: getDoubleclicksearchV2CustomerCustomerIdConversionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.doubleclicksearch.v2
        .customer(params)
        .conversion.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDoubleclicksearchV2CustomerCustomerIdConversion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.customer>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDoubleclicksearchV2CustomerCustomerIdConversionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDoubleclicksearchV2CustomerCustomerIdConversionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDoubleclicksearchV2CustomerCustomerIdConversion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.customer>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDoubleclicksearchV2CustomerCustomerIdConversionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.doubleclicksearch.v2.customer>['conversion']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDoubleclicksearchV2CustomerCustomerIdConversionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDoubleclicksearchV2ReportsMutationKey() {
  return ['doubleclicksearch', '/doubleclicksearch/v2/reports', 'POST'] as const
}

export function getPostDoubleclicksearchV2ReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.reports.post>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.reports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDoubleclicksearchV2ReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.doubleclicksearch.v2.reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDoubleclicksearchV2Reports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.doubleclicksearch.v2.reports.post>[0]
          options?: Parameters<typeof client.doubleclicksearch.v2.reports.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDoubleclicksearchV2ReportsMutationOptions<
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

export function getPostDoubleclicksearchV2ReportsGenerateMutationKey() {
  return ['doubleclicksearch', '/doubleclicksearch/v2/reports/generate', 'POST'] as const
}

export function getPostDoubleclicksearchV2ReportsGenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.generate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.generate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[0]
      options?: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDoubleclicksearchV2ReportsGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.doubleclicksearch.v2.reports.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDoubleclicksearchV2ReportsGenerate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.generate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.doubleclicksearch.v2.reports.generate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[0]
          options?: Parameters<typeof client.doubleclicksearch.v2.reports.generate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDoubleclicksearchV2ReportsGenerateMutationOptions<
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

export function getDoubleclicksearchV2ReportsReportIdQueryKey(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
) {
  return ['doubleclicksearch', '/doubleclicksearch/v2/reports/{reportId}', params] as const
}

export function getDoubleclicksearchV2ReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  options?: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDoubleclicksearchV2ReportsReportIdQueryKey>
  >({
    queryKey: getDoubleclicksearchV2ReportsReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.doubleclicksearch.v2
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDoubleclicksearchV2ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDoubleclicksearchV2ReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDoubleclicksearchV2ReportsReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDoubleclicksearchV2ReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDoubleclicksearchV2ReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDoubleclicksearchV2ReportsReportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDoubleclicksearchV2ReportsReportIdFilesReportFragmentQueryKey(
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

export function getDoubleclicksearchV2ReportsReportIdFilesReportFragmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.doubleclicksearch.v2.reports>[0],
  params2: Parameters<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDoubleclicksearchV2ReportsReportIdFilesReportFragmentQueryKey>
  >({
    queryKey: getDoubleclicksearchV2ReportsReportIdFilesReportFragmentQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.doubleclicksearch.v2
        .reports(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDoubleclicksearchV2ReportsReportIdFilesReportFragment<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDoubleclicksearchV2ReportsReportIdFilesReportFragmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDoubleclicksearchV2ReportsReportIdFilesReportFragmentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDoubleclicksearchV2ReportsReportIdFilesReportFragment<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDoubleclicksearchV2ReportsReportIdFilesReportFragmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.doubleclicksearch.v2.reports>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDoubleclicksearchV2ReportsReportIdFilesReportFragmentQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
