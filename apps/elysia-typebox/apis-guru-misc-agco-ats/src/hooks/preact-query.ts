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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2AftermarketServicesCertificatesQueryKey() {
  return ['api', '/api/v2/AftermarketServices/Certificates'] as const
}

export function getApiV2AftermarketServicesCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.AftermarketServices.Certificates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AftermarketServicesCertificatesQueryKey>
  >({
    queryKey: getApiV2AftermarketServicesCertificatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AftermarketServices.Certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AftermarketServicesCertificates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AftermarketServices.Certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AftermarketServicesCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AftermarketServicesCertificates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AftermarketServices.Certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AftermarketServicesCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2AftermarketServicesECUsSerialNumberMutationKey() {
  return ['api', '/api/v2/AftermarketServices/ECUs/{serialNumber}', 'PUT'] as const
}

export function getPutApiV2AftermarketServicesECUsSerialNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AftermarketServices.ECUs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AftermarketServicesECUsSerialNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AftermarketServices.ECUs(params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AftermarketServicesECUsSerialNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.ECUs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[0]
          options: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2AftermarketServicesECUsSerialNumberMutationOptions<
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

export function getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey(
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

export function getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: Parameters<
    ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey>
  >({
    queryKey: getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AftermarketServices.Engines(params).IQACodes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AftermarketServicesEnginesSerialNumberIQACodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AftermarketServicesEnginesSerialNumberIQACodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesMutationKey() {
  return ['api', '/api/v2/AftermarketServices/Engines/{serialNumber}/IQACodes', 'PUT'] as const
}

export function getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AftermarketServices.Engines(params).IQACodes.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AftermarketServicesEnginesSerialNumberIQACodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AftermarketServices.Engines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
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
  const mutationDefaults = getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesMutationOptions<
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

export function getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey(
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

export function getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey>
  >({
    queryKey: getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AftermarketServices.Engines(
        params,
      ).ProductionData.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AftermarketServicesEnginesSerialNumberProductionData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AftermarketServicesEnginesSerialNumberProductionData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AftermarketServicesHelloQueryKey() {
  return ['api', '/api/v2/AftermarketServices/Hello'] as const
}

export function getApiV2AftermarketServicesHelloQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.AftermarketServices.Hello.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AftermarketServicesHelloQueryKey>
  >({
    queryKey: getApiV2AftermarketServicesHelloQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AftermarketServices.Hello.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AftermarketServicesHello<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesHelloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AftermarketServices.Hello.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AftermarketServicesHelloQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AftermarketServicesHello<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesHelloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AftermarketServices.Hello.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AftermarketServicesHelloQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AftermarketServicesUserStatusesQueryKey(
  options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AftermarketServices/UserStatuses', keyArgs] as const
}

export function getApiV2AftermarketServicesUserStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AftermarketServicesUserStatusesQueryKey>
  >({
    queryKey: getApiV2AftermarketServicesUserStatusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AftermarketServices.UserStatuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AftermarketServicesUserStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesUserStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2AftermarketServicesUserStatusesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AftermarketServicesUserStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AftermarketServicesUserStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2AftermarketServicesUserStatusesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2AftermarketServicesUserStatusesMutationKey() {
  return ['api', '/api/v2/AftermarketServices/UserStatuses', 'PUT'] as const
}

export function getPutApiV2AftermarketServicesUserStatusesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[0]
      options?: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AftermarketServicesUserStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AftermarketServices.UserStatuses.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AftermarketServicesUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[0]
          options?: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2AftermarketServicesUserStatusesMutationOptions<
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

export function getPutApiV2AuthenticatedUsersUserIDTokensMutationKey() {
  return ['api', '/api/v2/AuthenticatedUsers/{UserID}/Tokens', 'PUT'] as const
}

export function getPutApiV2AuthenticatedUsersUserIDTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AuthenticatedUsers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AuthenticatedUsersUserIDTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthenticatedUsers(params)
        .Tokens.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AuthenticatedUsersUserIDTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthenticatedUsers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']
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
  const mutationDefaults = getPutApiV2AuthenticatedUsersUserIDTokensMutationOptions<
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

export function getPostApiV2AuthenticationMutationKey() {
  return ['api', '/api/v2/Authentication', 'POST'] as const
}

export function getPostApiV2AuthenticationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Authentication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Authentication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Authentication.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthenticationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Authentication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Authentication<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Authentication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Authentication.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Authentication.post>[0]
          options?: Parameters<typeof client.api.v2.Authentication.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AuthenticationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AuthenticationIsAliveQueryKey() {
  return ['api', '/api/v2/Authentication/IsAlive'] as const
}

export function getApiV2AuthenticationIsAliveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.Authentication.IsAlive.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthenticationIsAliveQueryKey>
  >({
    queryKey: getApiV2AuthenticationIsAliveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Authentication.IsAlive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthenticationIsAlive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthenticationIsAliveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Authentication.IsAlive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AuthenticationIsAliveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AuthenticationIsAlive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthenticationIsAliveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Authentication.IsAlive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AuthenticationIsAliveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2AuthenticationRequestPasswordResetMutationKey() {
  return ['api', '/api/v2/Authentication/RequestPasswordReset', 'POST'] as const
}

export function getPostApiV2AuthenticationRequestPasswordResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthenticationRequestPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Authentication.RequestPasswordReset.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthenticationRequestPasswordReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[0]
          options?: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AuthenticationRequestPasswordResetMutationOptions<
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

export function getPostApiV2AuthenticationResetPaswordMutationKey() {
  return ['api', '/api/v2/Authentication/ResetPasword', 'POST'] as const
}

export function getPostApiV2AuthenticationResetPaswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthenticationResetPaswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Authentication.ResetPasword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthenticationResetPasword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[0]
          options?: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AuthenticationResetPaswordMutationOptions<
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

export function getApiV2AuthorizationCategoriesQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCategories', keyArgs] as const
}

export function getApiV2AuthorizationCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationCategoriesQueryKey>
  >({
    queryKey: getApiV2AuthorizationCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AuthorizationCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AuthorizationCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AuthorizationCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2AuthorizationCategoriesMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories', 'POST'] as const
}

export function getPostApiV2AuthorizationCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCategories.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCategories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCategories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.AuthorizationCategories.post>[0]
          options?: Parameters<typeof client.api.v2.AuthorizationCategories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AuthorizationCategoriesMutationOptions<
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

export function getApiV2AuthorizationCategoriesUsersQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCategories/Users', keyArgs] as const
}

export function getApiV2AuthorizationCategoriesUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationCategoriesUsersQueryKey>
  >({
    queryKey: getApiV2AuthorizationCategoriesUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AuthorizationCategories.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationCategoriesUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCategoriesUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AuthorizationCategoriesUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationCategoriesUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCategoriesUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AuthorizationCategoriesUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2AuthorizationCategoriesIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}', 'PUT'] as const
}

export function getPutApiV2AuthorizationCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AuthorizationCategories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AuthorizationCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCategories(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AuthorizationCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2AuthorizationCategoriesIdMutationOptions<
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

export function getDeleteApiV2AuthorizationCategoriesIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}', 'DELETE'] as const
}

export function getDeleteApiV2AuthorizationCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AuthorizationCategories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCategories(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AuthorizationCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']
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
  const mutationDefaults = getDeleteApiV2AuthorizationCategoriesIdMutationOptions<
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

export function getPostApiV2AuthorizationCategoriesIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}/Users/{userID}', 'POST'] as const
}

export function getPostApiV2AuthorizationCategoriesIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCategoriesIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCategories(params)
        .Users(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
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
  const mutationDefaults = getPostApiV2AuthorizationCategoriesIdUsersUserIDMutationOptions<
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

export function getDeleteApiV2AuthorizationCategoriesIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}/Users/{userID}', 'DELETE'] as const
}

export function getDeleteApiV2AuthorizationCategoriesIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCategoriesIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCategories(params)
        .Users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCategories>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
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
  const mutationDefaults = getDeleteApiV2AuthorizationCategoriesIdUsersUserIDMutationOptions<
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

export function getApiV2AuthorizationCodeDefinitionsQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCodeDefinitions', keyArgs] as const
}

export function getApiV2AuthorizationCodeDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationCodeDefinitionsQueryKey>
  >({
    queryKey: getApiV2AuthorizationCodeDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AuthorizationCodeDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationCodeDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodeDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AuthorizationCodeDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationCodeDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodeDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AuthorizationCodeDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2AuthorizationCodeDefinitionsMutationKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions', 'POST'] as const
}

export function getPostApiV2AuthorizationCodeDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCodeDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCodeDefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationCodeDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[0]
          options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AuthorizationCodeDefinitionsMutationOptions<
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

export function getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationKey() {
  return [
    'api',
    '/api/v2/AuthorizationCodeDefinitions/{ID}/Categories/{categoryID}',
    'POST',
  ] as const
}

export function getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(params)
        .Categories(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationOptions<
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

export function getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationKey() {
  return [
    'api',
    '/api/v2/AuthorizationCodeDefinitions/{ID}/Categories/{categoryID}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(params)
        .Categories(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationOptions<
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

export function getApiV2AuthorizationCodeDefinitionsIdQueryKey(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
) {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', params] as const
}

export function getApiV2AuthorizationCodeDefinitionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationCodeDefinitionsIdQueryKey>
  >({
    queryKey: getApiV2AuthorizationCodeDefinitionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationCodeDefinitionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodeDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AuthorizationCodeDefinitionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationCodeDefinitionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodeDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AuthorizationCodeDefinitionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2AuthorizationCodeDefinitionsIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', 'PUT'] as const
}

export function getPutApiV2AuthorizationCodeDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AuthorizationCodeDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AuthorizationCodeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']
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
  const mutationDefaults = getPutApiV2AuthorizationCodeDefinitionsIdMutationOptions<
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

export function getDeleteApiV2AuthorizationCodeDefinitionsIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', 'DELETE'] as const
}

export function getDeleteApiV2AuthorizationCodeDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCodeDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AuthorizationCodeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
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
  const mutationDefaults = getDeleteApiV2AuthorizationCodeDefinitionsIdMutationOptions<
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

export function getApiV2AuthorizationCodesQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCodes', keyArgs] as const
}

export function getApiV2AuthorizationCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationCodesQueryKey>
  >({
    queryKey: getApiV2AuthorizationCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AuthorizationCodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AuthorizationCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AuthorizationCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2AuthorizationCodesMutationKey() {
  return ['api', '/api/v2/AuthorizationCodes', 'POST'] as const
}

export function getPostApiV2AuthorizationCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCodes.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCodes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationCodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.AuthorizationCodes.post>[0]
          options?: Parameters<typeof client.api.v2.AuthorizationCodes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AuthorizationCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AuthorizationCodesIdQueryKey(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}', params] as const
}

export function getApiV2AuthorizationCodesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationCodesIdQueryKey>
  >({
    queryKey: getApiV2AuthorizationCodesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationCodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AuthorizationCodesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationCodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AuthorizationCodesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2AuthorizationCodesIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCodes/{id}', 'PUT'] as const
}

export function getPutApiV2AuthorizationCodesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AuthorizationCodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AuthorizationCodesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCodes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AuthorizationCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2AuthorizationCodesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2AuthorizationCodesIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCodes/{id}', 'DELETE'] as const
}

export function getDeleteApiV2AuthorizationCodesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.AuthorizationCodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCodesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCodes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AuthorizationCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2AuthorizationCodesIdMutationOptions<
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

export function getApiV2AuthorizationCodesIdContactInformationQueryKey(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}/ContactInformation', params] as const
}

export function getApiV2AuthorizationCodesIdContactInformationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationCodesIdContactInformationQueryKey>
  >({
    queryKey: getApiV2AuthorizationCodesIdContactInformationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodes(params)
        .ContactInformation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationCodesIdContactInformation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodesIdContactInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AuthorizationCodesIdContactInformationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationCodesIdContactInformation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodesIdContactInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AuthorizationCodesIdContactInformationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AuthorizationCodesIdValidateQueryKey(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}/Validate', params] as const
}

export function getApiV2AuthorizationCodesIdValidateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationCodesIdValidateQueryKey>
  >({
    queryKey: getApiV2AuthorizationCodesIdValidateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodes(params)
        .Validate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationCodesIdValidate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodesIdValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AuthorizationCodesIdValidateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationCodesIdValidate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.AuthorizationCodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationCodesIdValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AuthorizationCodesIdValidateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AuthorizationContactInformationQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationContactInformation', keyArgs] as const
}

export function getApiV2AuthorizationContactInformationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorizationContactInformationQueryKey>
  >({
    queryKey: getApiV2AuthorizationContactInformationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.AuthorizationContactInformation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorizationContactInformation<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationContactInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AuthorizationContactInformationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorizationContactInformation<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorizationContactInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AuthorizationContactInformationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2AuthorizationContactInformationMutationKey() {
  return ['api', '/api/v2/AuthorizationContactInformation', 'POST'] as const
}

export function getPostApiV2AuthorizationContactInformationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationContactInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationContactInformation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationContactInformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[0]
          options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AuthorizationContactInformationMutationOptions<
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

export function getApiV2BrandsQueryKey() {
  return ['api', '/api/v2/Brands'] as const
}

export function getApiV2BrandsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Brands.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Brands.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BrandsQueryKey>
  >({
    queryKey: getApiV2BrandsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Brands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Brands<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Brands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Brands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2BrandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Brands<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Brands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Brands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2BrandsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2BundlesQueryKey(options?: Parameters<typeof client.api.v2.Bundles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Bundles', keyArgs] as const
}

export function getApiV2BundlesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Bundles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BundlesQueryKey>
  >({
    queryKey: getApiV2BundlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Bundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Bundles<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Bundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2BundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Bundles<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Bundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2BundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2BundlesMutationKey() {
  return ['api', '/api/v2/Bundles', 'POST'] as const
}

export function getPostApiV2BundlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Bundles.post>[0]
      options?: Parameters<typeof client.api.v2.Bundles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2BundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Bundles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Bundles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Bundles.post>[0]
          options?: Parameters<typeof client.api.v2.Bundles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2BundlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2BundlesIDQueryKey(params: Parameters<typeof client.api.v2.Bundles>[0]) {
  return ['api', '/api/v2/Bundles/{ID}', params] as const
}

export function getApiV2BundlesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2BundlesIDQueryKey>
  >({
    queryKey: getApiV2BundlesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Bundles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2BundlesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BundlesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2BundlesIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2BundlesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2BundlesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2BundlesIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2BundlesIDMutationKey() {
  return ['api', '/api/v2/Bundles/{ID}', 'PUT'] as const
}

export function getPutApiV2BundlesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Bundles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2BundlesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Bundles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2BundlesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2BundlesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2BundlesIDMutationKey() {
  return ['api', '/api/v2/Bundles/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2BundlesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Bundles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2BundlesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Bundles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2BundlesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Bundles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2BundlesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ClientsQueryKey(options?: Parameters<typeof client.api.v2.Clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients', keyArgs] as const
}

export function getApiV2ClientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Clients.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClientsQueryKey>
  >({
    queryKey: getApiV2ClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Clients<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Clients<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ClientsClientIDCachedFilesQueryKey(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients/{ClientID}/CachedFiles', params, keyArgs] as const
}

export function getApiV2ClientsClientIDCachedFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClientsClientIDCachedFilesQueryKey>
  >({
    queryKey: getApiV2ClientsClientIDCachedFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Clients(params)
        .CachedFiles.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ClientsClientIDCachedFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsClientIDCachedFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2ClientsClientIDCachedFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ClientsClientIDCachedFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsClientIDCachedFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2ClientsClientIDCachedFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ClientsClientIDPackageReportsQueryKey(
  params: Parameters<typeof client.api.v2.Clients>[0],
) {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports', params] as const
}

export function getApiV2ClientsClientIDPackageReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClientsClientIDPackageReportsQueryKey>
  >({
    queryKey: getApiV2ClientsClientIDPackageReportsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Clients(params)
        .PackageReports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ClientsClientIDPackageReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsClientIDPackageReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ClientsClientIDPackageReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ClientsClientIDPackageReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsClientIDPackageReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ClientsClientIDPackageReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ClientsClientIDPackageReportsMutationKey() {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports', 'PUT'] as const
}

export function getPutApiV2ClientsClientIDPackageReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ClientsClientIDPackageReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Clients(params).PackageReports.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ClientsClientIDPackageReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ClientsClientIDPackageReportsMutationOptions<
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

export function getPutApiV2ClientsClientIDPackageReportsBatchMutationKey() {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports/Batch', 'PUT'] as const
}

export function getPutApiV2ClientsClientIDPackageReportsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ClientsClientIDPackageReportsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Clients(params)
        .PackageReports.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ClientsClientIDPackageReportsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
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
  const mutationDefaults = getPutApiV2ClientsClientIDPackageReportsBatchMutationOptions<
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

export function getApiV2ClientsIDQueryKey(params: Parameters<typeof client.api.v2.Clients>[0]) {
  return ['api', '/api/v2/Clients/{ID}', params] as const
}

export function getApiV2ClientsIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Clients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClientsIDQueryKey>
  >({
    queryKey: getApiV2ClientsIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ClientsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ClientsIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ClientsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ClientsIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2ClientsIDMutationKey() {
  return ['api', '/api/v2/Clients/{ID}', 'PUT'] as const
}

export function getPutApiV2ClientsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ClientsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Clients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ClientsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ClientsIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients/{ID}/AvailableUpdateGroupSubscriptions', params, keyArgs] as const
}

export function getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey>
  >({
    queryKey: getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Clients(params)
        .AvailableUpdateGroupSubscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ClientsIDAvailableUpdateGroupSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ClientsIDAvailableUpdateGroupSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients/{ID}/UpdateGroupSubscriptions', params, keyArgs] as const
}

export function getApiV2ClientsIDUpdateGroupSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey>
  >({
    queryKey: getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Clients(params)
        .UpdateGroupSubscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ClientsIDUpdateGroupSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ClientsIDUpdateGroupSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ClientsIDUpdateGroupSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ClientsIDUpdateGroupSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ContentDefinitionAttributesBatchMutationKey() {
  return ['api', '/api/v2/ContentDefinitionAttributes/Batch', 'PUT'] as const
}

export function getPutApiV2ContentDefinitionAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentDefinitionAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentDefinitionAttributes.Batch.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentDefinitionAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[0]
          options?: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ContentDefinitionAttributesBatchMutationOptions<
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

export function getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationKey() {
  return [
    'api',
    '/api/v2/ContentDefinitionAttributes/{contentDefinitionAttributeID}',
    'PUT',
  ] as const
}

export function getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitionAttributes(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentDefinitionAttributesContentDefinitionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']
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
    getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationOptions<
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

export function getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationKey() {
  return [
    'api',
    '/api/v2/ContentDefinitionAttributes/{contentDefinitionAttributeID}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitionAttributes(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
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
    getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationOptions<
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

export function getApiV2ContentDefinitionsQueryKey(
  options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentDefinitions', keyArgs] as const
}

export function getApiV2ContentDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentDefinitionsQueryKey>
  >({
    queryKey: getApiV2ContentDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.ContentDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ContentDefinitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ContentDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ContentDefinitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2ContentDefinitionsMutationKey() {
  return ['api', '/api/v2/ContentDefinitions', 'POST'] as const
}

export function getPostApiV2ContentDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.ContentDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentDefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.ContentDefinitions.post>[0]
          options?: Parameters<typeof client.api.v2.ContentDefinitions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ContentDefinitionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentDefinitionsContentDefinitionIDQueryKey(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}', params, keyArgs] as const
}

export function getApiV2ContentDefinitionsContentDefinitionIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentDefinitionsContentDefinitionIDQueryKey>
  >({
    queryKey: getApiV2ContentDefinitionsContentDefinitionIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentDefinitionsContentDefinitionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentDefinitionsContentDefinitionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContentDefinitionsContentDefinitionIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContentDefinitionsContentDefinitionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentDefinitionsContentDefinitionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContentDefinitionsContentDefinitionIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ContentDefinitionsContentDefinitionIDMutationKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}', 'PUT'] as const
}

export function getPutApiV2ContentDefinitionsContentDefinitionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentDefinitionsContentDefinitionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentDefinitions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentDefinitionsContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ContentDefinitionsContentDefinitionIDMutationOptions<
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

export function getDeleteApiV2ContentDefinitionsContentDefinitionIDMutationKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}', 'DELETE'] as const
}

export function getDeleteApiV2ContentDefinitionsContentDefinitionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentDefinitionsContentDefinitionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentDefinitions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentDefinitionsContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2ContentDefinitionsContentDefinitionIDMutationOptions<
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

export function getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey(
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

export function getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey>
  >({
    queryKey: getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(params)
        .Attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentDefinitionsContentDefinitionIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContentDefinitionsContentDefinitionIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesMutationKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes', 'POST'] as const
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentDefinitionsContentDefinitionIDAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(params)
        .Attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentDefinitionsContentDefinitionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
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
    getPostApiV2ContentDefinitionsContentDefinitionIDAttributesMutationOptions<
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

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchMutationKey() {
  return [
    'api',
    '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes/Batch',
    'POST',
  ] as const
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(params)
        .Attributes.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentDefinitionsContentDefinitionIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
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
    getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchMutationOptions<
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

export function getApiV2ContentReleasesQueryKey(
  options?: Parameters<typeof client.api.v2.ContentReleases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentReleases', keyArgs] as const
}

export function getApiV2ContentReleasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.ContentReleases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentReleasesQueryKey>
  >({
    queryKey: getApiV2ContentReleasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.ContentReleases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentReleases<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentReleases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ContentReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ContentReleases<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentReleases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ContentReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2ContentReleasesMutationKey() {
  return ['api', '/api/v2/ContentReleases', 'POST'] as const
}

export function getPostApiV2ContentReleasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentReleases.post>[0]
      options?: Parameters<typeof client.api.v2.ContentReleases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentReleases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.ContentReleases.post>[0]
          options?: Parameters<typeof client.api.v2.ContentReleases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ContentReleasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentReleasesContentReleaseIdQueryKey(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
) {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', params] as const
}

export function getApiV2ContentReleasesContentReleaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentReleasesContentReleaseIdQueryKey>
  >({
    queryKey: getApiV2ContentReleasesContentReleaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .ContentReleases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentReleasesContentReleaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentReleasesContentReleaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContentReleasesContentReleaseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContentReleasesContentReleaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentReleasesContentReleaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContentReleasesContentReleaseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ContentReleasesContentReleaseIdMutationKey() {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', 'PUT'] as const
}

export function getPutApiV2ContentReleasesContentReleaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentReleases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentReleasesContentReleaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentReleases(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentReleasesContentReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ContentReleasesContentReleaseIdMutationOptions<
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

export function getDeleteApiV2ContentReleasesContentReleaseIdMutationKey() {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', 'DELETE'] as const
}

export function getDeleteApiV2ContentReleasesContentReleaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentReleases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentReleasesContentReleaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentReleases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentReleasesContentReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentReleases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2ContentReleasesContentReleaseIdMutationOptions<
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

export function getPutApiV2ContentSubmissionAttributesBatchMutationKey() {
  return ['api', '/api/v2/ContentSubmissionAttributes/Batch', 'PUT'] as const
}

export function getPutApiV2ContentSubmissionAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentSubmissionAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissionAttributes.Batch.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentSubmissionAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[0]
          options?: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ContentSubmissionAttributesBatchMutationOptions<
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

export function getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationKey() {
  return [
    'api',
    '/api/v2/ContentSubmissionAttributes/{contentSubmissionAttributeID}',
    'PUT',
  ] as const
}

export function getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionAttributes(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentSubmissionAttributesContentSubmissionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']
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
    getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationOptions<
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

export function getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationKey() {
  return [
    'api',
    '/api/v2/ContentSubmissionAttributes/{contentSubmissionAttributeID}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionAttributes(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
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
    getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationOptions<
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

export function getApiV2ContentSubmissionTypesQueryKey(
  options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentSubmissionTypes', keyArgs] as const
}

export function getApiV2ContentSubmissionTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentSubmissionTypesQueryKey>
  >({
    queryKey: getApiV2ContentSubmissionTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.ContentSubmissionTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentSubmissionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContentSubmissionTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContentSubmissionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContentSubmissionTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2ContentSubmissionTypesMutationKey() {
  return ['api', '/api/v2/ContentSubmissionTypes', 'POST'] as const
}

export function getPostApiV2ContentSubmissionTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentSubmissionTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissionTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentSubmissionTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[0]
          options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ContentSubmissionTypesMutationOptions<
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

export function getApiV2ContentSubmissionTypesIdQueryKey(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
) {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', params] as const
}

export function getApiV2ContentSubmissionTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentSubmissionTypesIdQueryKey>
  >({
    queryKey: getApiV2ContentSubmissionTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionTypes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentSubmissionTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContentSubmissionTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContentSubmissionTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContentSubmissionTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ContentSubmissionTypesIdMutationKey() {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', 'PUT'] as const
}

export function getPutApiV2ContentSubmissionTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentSubmissionTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissionTypes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentSubmissionTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ContentSubmissionTypesIdMutationOptions<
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

export function getDeleteApiV2ContentSubmissionTypesIdMutationKey() {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', 'DELETE'] as const
}

export function getDeleteApiV2ContentSubmissionTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentSubmissionTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionTypes(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentSubmissionTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissionTypes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2ContentSubmissionTypesIdMutationOptions<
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

export function getApiV2ContentSubmissionsQueryKey(
  options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentSubmissions', keyArgs] as const
}

export function getApiV2ContentSubmissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentSubmissionsQueryKey>
  >({
    queryKey: getApiV2ContentSubmissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.ContentSubmissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentSubmissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ContentSubmissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ContentSubmissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ContentSubmissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2ContentSubmissionsMutationKey() {
  return ['api', '/api/v2/ContentSubmissions', 'POST'] as const
}

export function getPostApiV2ContentSubmissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissions.post>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.ContentSubmissions.post>[0]
          options?: Parameters<typeof client.api.v2.ContentSubmissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ContentSubmissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentSubmissionsContentSubmissionIDQueryKey(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}', params, keyArgs] as const
}

export function getApiV2ContentSubmissionsContentSubmissionIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDQueryKey>
  >({
    queryKey: getApiV2ContentSubmissionsContentSubmissionIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentSubmissionsContentSubmissionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContentSubmissionsContentSubmissionIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContentSubmissionsContentSubmissionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContentSubmissionsContentSubmissionIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ContentSubmissionsContentSubmissionIDMutationKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}', 'PUT'] as const
}

export function getPutApiV2ContentSubmissionsContentSubmissionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentSubmissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentSubmissionsContentSubmissionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentSubmissionsContentSubmissionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ContentSubmissionsContentSubmissionIDMutationOptions<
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

export function getDeleteApiV2ContentSubmissionsContentSubmissionIDMutationKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}', 'DELETE'] as const
}

export function getDeleteApiV2ContentSubmissionsContentSubmissionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentSubmissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentSubmissionsContentSubmissionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentSubmissionsContentSubmissionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2ContentSubmissionsContentSubmissionIDMutationOptions<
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

export function getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey(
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

export function getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey>
  >({
    queryKey: getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(params)
        .Attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentSubmissionsContentSubmissionIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContentSubmissionsContentSubmissionIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesMutationKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes', 'POST'] as const
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentSubmissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentSubmissionsContentSubmissionIDAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(params)
        .Attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentSubmissionsContentSubmissionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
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
    getPostApiV2ContentSubmissionsContentSubmissionIDAttributesMutationOptions<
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

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchMutationKey() {
  return [
    'api',
    '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes/Batch',
    'POST',
  ] as const
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.ContentSubmissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(params)
        .Attributes.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentSubmissionsContentSubmissionIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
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
    getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchMutationOptions<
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

export function getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey(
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

export function getApiV2ContentSubmissionsContentSubmissionIDStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey>
  >({
    queryKey: getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(params)
        .Status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ContentSubmissionsContentSubmissionIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ContentSubmissionsContentSubmissionIDStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ContentSubmissionsContentSubmissionIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.ContentSubmissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ContentSubmissionsContentSubmissionIDStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2DealerByCountryQueryKey(
  options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/DealerByCountry', keyArgs] as const
}

export function getApiV2DealerByCountryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DealerByCountryQueryKey>
  >({
    queryKey: getApiV2DealerByCountryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.DealerByCountry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DealerByCountry<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DealerByCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DealerByCountryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2DealerByCountry<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DealerByCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DealerByCountryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2DealersQueryKey(options?: Parameters<typeof client.api.v2.Dealers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Dealers', keyArgs] as const
}

export function getApiV2DealersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Dealers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DealersQueryKey>
  >({
    queryKey: getApiV2DealersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Dealers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Dealers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DealersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Dealers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2DealersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Dealers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DealersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Dealers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2DealersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2DealersDealerCodeQueryKey(
  params: Parameters<typeof client.api.v2.Dealers>[0],
) {
  return ['api', '/api/v2/Dealers/{DealerCode}', params] as const
}

export function getApiV2DealersDealerCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Dealers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Dealers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2DealersDealerCodeQueryKey>
  >({
    queryKey: getApiV2DealersDealerCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Dealers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2DealersDealerCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Dealers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DealersDealerCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Dealers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2DealersDealerCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2DealersDealerCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Dealers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2DealersDealerCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Dealers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2DealersDealerCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2FilesQueryKey(options?: Parameters<typeof client.api.v2.Files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Files', keyArgs] as const
}

export function getApiV2FilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2FilesQueryKey>
  >({
    queryKey: getApiV2FilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Files<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2FilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Files<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2FilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2FilesMutationKey() {
  return ['api', '/api/v2/Files', 'POST'] as const
}

export function getPostApiV2FilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Files.post>[0]
      options?: Parameters<typeof client.api.v2.Files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2FilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Files.post>[0]
          options?: Parameters<typeof client.api.v2.Files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2FilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2FilesIDQueryKey(params: Parameters<typeof client.api.v2.Files>[0]) {
  return ['api', '/api/v2/Files/{ID}', params] as const
}

export function getApiV2FilesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2FilesIDQueryKey>
  >({
    queryKey: getApiV2FilesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2FilesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FilesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2FilesIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2FilesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FilesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2FilesIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2FilesIDMutationKey() {
  return ['api', '/api/v2/Files/{ID}', 'PUT'] as const
}

export function getPutApiV2FilesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2FilesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Files(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2FilesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2FilesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2FilesIDMutationKey() {
  return ['api', '/api/v2/Files/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2FilesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2FilesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2FilesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2FilesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2FilesIDFileContentsQueryKey(
  params: Parameters<typeof client.api.v2.Files>[0],
) {
  return ['api', '/api/v2/Files/{ID}/FileContents', params] as const
}

export function getApiV2FilesIDFileContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2FilesIDFileContentsQueryKey>
  >({
    queryKey: getApiV2FilesIDFileContentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Files(params)
        .FileContents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2FilesIDFileContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FilesIDFileContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2FilesIDFileContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2FilesIDFileContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2FilesIDFileContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2FilesIDFileContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2FilesIDFileContentsMutationKey() {
  return ['api', '/api/v2/Files/{ID}/FileContents', 'PUT'] as const
}

export function getPutApiV2FilesIDFileContentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2FilesIDFileContentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Files(params).FileContents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2FilesIDFileContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2FilesIDFileContentsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2GlobalImageCategoriesQueryKey(
  options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImageCategories', keyArgs] as const
}

export function getApiV2GlobalImageCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GlobalImageCategoriesQueryKey>
  >({
    queryKey: getApiV2GlobalImageCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.GlobalImageCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GlobalImageCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImageCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2GlobalImageCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2GlobalImageCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImageCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2GlobalImageCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2GlobalImageCategoriesMutationKey() {
  return ['api', '/api/v2/GlobalImageCategories', 'POST'] as const
}

export function getPostApiV2GlobalImageCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.GlobalImageCategories.post>[0]
      options?: Parameters<typeof client.api.v2.GlobalImageCategories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2GlobalImageCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.GlobalImageCategories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2GlobalImageCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.GlobalImageCategories.post>[0]
          options?: Parameters<typeof client.api.v2.GlobalImageCategories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2GlobalImageCategoriesMutationOptions<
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

export function getApiV2GlobalImageCategoriesIDQueryKey(
  params: Parameters<typeof client.api.v2.GlobalImageCategories>[0],
) {
  return ['api', '/api/v2/GlobalImageCategories/{ID}', params] as const
}

export function getApiV2GlobalImageCategoriesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImageCategories>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GlobalImageCategoriesIDQueryKey>
  >({
    queryKey: getApiV2GlobalImageCategoriesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .GlobalImageCategories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GlobalImageCategoriesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImageCategories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImageCategoriesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2GlobalImageCategoriesIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2GlobalImageCategoriesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImageCategories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImageCategoriesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2GlobalImageCategoriesIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2GlobalImagesQueryKey(
  options?: Parameters<typeof client.api.v2.GlobalImages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImages', keyArgs] as const
}

export function getApiV2GlobalImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.GlobalImages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GlobalImagesQueryKey>
  >({
    queryKey: getApiV2GlobalImagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.GlobalImages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GlobalImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.GlobalImages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2GlobalImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2GlobalImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.GlobalImages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2GlobalImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2GlobalImagesMutationKey() {
  return ['api', '/api/v2/GlobalImages', 'POST'] as const
}

export function getPostApiV2GlobalImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.GlobalImages.post>[0]
      options?: Parameters<typeof client.api.v2.GlobalImages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2GlobalImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.GlobalImages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2GlobalImages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.GlobalImages.post>[0]
          options?: Parameters<typeof client.api.v2.GlobalImages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2GlobalImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2GlobalImagesIDQueryKey(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
) {
  return ['api', '/api/v2/GlobalImages/{ID}', params] as const
}

export function getApiV2GlobalImagesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GlobalImagesIDQueryKey>
  >({
    queryKey: getApiV2GlobalImagesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .GlobalImages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GlobalImagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImagesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2GlobalImagesIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2GlobalImagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImagesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2GlobalImagesIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2GlobalImagesIDMutationKey() {
  return ['api', '/api/v2/GlobalImages/{ID}', 'PUT'] as const
}

export function getPutApiV2GlobalImagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.GlobalImages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2GlobalImagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.GlobalImages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2GlobalImagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2GlobalImagesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2GlobalImagesIDMutationKey() {
  return ['api', '/api/v2/GlobalImages/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2GlobalImagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.GlobalImages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2GlobalImagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.GlobalImages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2GlobalImagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2GlobalImagesIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2GlobalImagesIDImageContentsQueryKey(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImages/{ID}/ImageContents', params, keyArgs] as const
}

export function getApiV2GlobalImagesIDImageContentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GlobalImagesIDImageContentsQueryKey>
  >({
    queryKey: getApiV2GlobalImagesIDImageContentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .GlobalImages(params)
        .ImageContents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2GlobalImagesIDImageContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImagesIDImageContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2GlobalImagesIDImageContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2GlobalImagesIDImageContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GlobalImagesIDImageContentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2GlobalImagesIDImageContentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2GlobalImagesIDImageContentsMutationKey() {
  return ['api', '/api/v2/GlobalImages/{ID}/ImageContents', 'PUT'] as const
}

export function getPutApiV2GlobalImagesIDImageContentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.GlobalImages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2GlobalImagesIDImageContentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .GlobalImages(params)
        .ImageContents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2GlobalImagesIDImageContents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.GlobalImages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']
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
  const mutationDefaults = getPutApiV2GlobalImagesIDImageContentsMutationOptions<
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

export function getApiV2LanguagesQueryKey(
  options?: Parameters<typeof client.api.v2.Languages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Languages', keyArgs] as const
}

export function getApiV2LanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LanguagesQueryKey>
  >({
    queryKey: getApiV2LanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Languages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Languages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2LanguagesMutationKey() {
  return ['api', '/api/v2/Languages', 'POST'] as const
}

export function getPostApiV2LanguagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Languages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Languages.post>[0]
      options?: Parameters<typeof client.api.v2.Languages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2LanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Languages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Languages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Languages.post>[0]
          options?: Parameters<typeof client.api.v2.Languages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2LanguagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2LanguagesLocaleIDQueryKey(
  params: Parameters<typeof client.api.v2.Languages>[0],
) {
  return ['api', '/api/v2/Languages/{LocaleID}', params] as const
}

export function getApiV2LanguagesLocaleIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Languages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LanguagesLocaleIDQueryKey>
  >({
    queryKey: getApiV2LanguagesLocaleIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Languages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LanguagesLocaleID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguagesLocaleIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2LanguagesLocaleIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2LanguagesLocaleID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguagesLocaleIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2LanguagesLocaleIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2LanguagesLocaleIDMutationKey() {
  return ['api', '/api/v2/Languages/{LocaleID}', 'PUT'] as const
}

export function getPutApiV2LanguagesLocaleIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Languages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2LanguagesLocaleIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Languages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2LanguagesLocaleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2LanguagesLocaleIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2LanguagesLocaleIDMutationKey() {
  return ['api', '/api/v2/Languages/{LocaleID}', 'DELETE'] as const
}

export function getDeleteApiV2LanguagesLocaleIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Languages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2LanguagesLocaleIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Languages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2LanguagesLocaleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Languages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2LanguagesLocaleIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2LicenseActivationsMutationKey() {
  return ['api', '/api/v2/LicenseActivations', 'POST'] as const
}

export function getPostApiV2LicenseActivationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.LicenseActivations.post>[0]
      options?: Parameters<typeof client.api.v2.LicenseActivations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2LicenseActivationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.LicenseActivations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2LicenseActivations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.LicenseActivations.post>[0]
          options?: Parameters<typeof client.api.v2.LicenseActivations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2LicenseActivationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2LicenseActivationsRegisterEDTLiteMutationKey() {
  return ['api', '/api/v2/LicenseActivations/RegisterEDTLite', 'POST'] as const
}

export function getPostApiV2LicenseActivationsRegisterEDTLiteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[0]
      options?: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2LicenseActivationsRegisterEDTLiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.LicenseActivations.RegisterEDTLite.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2LicenseActivationsRegisterEDTLite<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[0]
          options?: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2LicenseActivationsRegisterEDTLiteMutationOptions<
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

export function getPutApiV2LicenseActivationsIDMutationKey() {
  return ['api', '/api/v2/LicenseActivations/{ID}', 'PUT'] as const
}

export function getPutApiV2LicenseActivationsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.LicenseActivations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2LicenseActivationsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.LicenseActivations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2LicenseActivationsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.LicenseActivations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2LicenseActivationsIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV2LicenseActivationsIDConfirmMutationKey() {
  return ['api', '/api/v2/LicenseActivations/{ID}/Confirm', 'PUT'] as const
}

export function getPutApiV2LicenseActivationsIDConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.LicenseActivations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2LicenseActivationsIDConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .LicenseActivations(params)
        .Confirm.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2LicenseActivationsIDConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.LicenseActivations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']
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
  const mutationDefaults = getPutApiV2LicenseActivationsIDConfirmMutationOptions<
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

export function getApiV2LicensesQueryKey(
  options?: Parameters<typeof client.api.v2.Licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Licenses', keyArgs] as const
}

export function getApiV2LicensesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LicensesQueryKey>
  >({
    queryKey: getApiV2LicensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Licenses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Licenses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2LicensesIDQueryKey(params: Parameters<typeof client.api.v2.Licenses>[0]) {
  return ['api', '/api/v2/Licenses/{ID}', params] as const
}

export function getApiV2LicensesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Licenses>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Licenses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LicensesIDQueryKey>
  >({
    queryKey: getApiV2LicensesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Licenses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LicensesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Licenses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LicensesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Licenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LicensesIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2LicensesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Licenses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LicensesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Licenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LicensesIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2LogsQueryKey(options?: Parameters<typeof client.api.v2.Logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Logs', keyArgs] as const
}

export function getApiV2LogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LogsQueryKey>
  >({
    queryKey: getApiV2LogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Logs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Logs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2LogsMutationKey() {
  return ['api', '/api/v2/Logs', 'POST'] as const
}

export function getPostApiV2LogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Logs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v2.Logs.post>[0]
      options: Parameters<typeof client.api.v2.Logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2LogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Logs.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v2.Logs.post>[0]
          options: Parameters<typeof client.api.v2.Logs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2LogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2LogsIDQueryKey(params: Parameters<typeof client.api.v2.Logs>[0]) {
  return ['api', '/api/v2/Logs/{ID}', params] as const
}

export function getApiV2LogsIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Logs>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Logs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LogsIDQueryKey>
  >({
    queryKey: getApiV2LogsIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2LogsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LogsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LogsIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2LogsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LogsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LogsIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2NotificationsMutationKey() {
  return ['api', '/api/v2/Notifications', 'POST'] as const
}

export function getPostApiV2NotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Notifications.post>[0]
      options?: Parameters<typeof client.api.v2.Notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2NotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Notifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Notifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Notifications.post>[0]
          options?: Parameters<typeof client.api.v2.Notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2NotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PackageTypesQueryKey(
  options?: Parameters<typeof client.api.v2.PackageTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PackageTypes', keyArgs] as const
}

export function getApiV2PackageTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.PackageTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PackageTypesQueryKey>
  >({
    queryKey: getApiV2PackageTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.PackageTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PackageTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackageTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PackageTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PackageTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PackageTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackageTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PackageTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PackageTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2PackageTypesMutationKey() {
  return ['api', '/api/v2/PackageTypes', 'POST'] as const
}

export function getPostApiV2PackageTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.PackageTypes.post>[0]
      options?: Parameters<typeof client.api.v2.PackageTypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PackageTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PackageTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.PackageTypes.post>[0]
          options?: Parameters<typeof client.api.v2.PackageTypes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2PackageTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PackageTypesIDQueryKey(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
) {
  return ['api', '/api/v2/PackageTypes/{ID}', params] as const
}

export function getApiV2PackageTypesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PackageTypesIDQueryKey>
  >({
    queryKey: getApiV2PackageTypesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .PackageTypes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PackageTypesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackageTypesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PackageTypesIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PackageTypesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackageTypesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PackageTypesIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2PackageTypesIDMutationKey() {
  return ['api', '/api/v2/PackageTypes/{ID}', 'PUT'] as const
}

export function getPutApiV2PackageTypesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.PackageTypes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PackageTypesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PackageTypesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2PackageTypesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PackageTypesIDMutationKey() {
  return ['api', '/api/v2/PackageTypes/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2PackageTypesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.PackageTypes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PackageTypesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PackageTypesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2PackageTypesIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2PackageTypesIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/PackageTypes/{id}/Users/{userID}', 'POST'] as const
}

export function getPostApiV2PackageTypesIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PackageTypesIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .PackageTypes(params)
        .Users(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PackageTypesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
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
  const mutationDefaults = getPostApiV2PackageTypesIdUsersUserIDMutationOptions<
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

export function getDeleteApiV2PackageTypesIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/PackageTypes/{id}/Users/{userID}', 'DELETE'] as const
}

export function getDeleteApiV2PackageTypesIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PackageTypesIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .PackageTypes(params)
        .Users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PackageTypesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.PackageTypes>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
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
  const mutationDefaults = getDeleteApiV2PackageTypesIdUsersUserIDMutationOptions<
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

export function getApiV2PackageTypetoBundlesQueryKey(
  options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PackageTypetoBundles', keyArgs] as const
}

export function getApiV2PackageTypetoBundlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PackageTypetoBundlesQueryKey>
  >({
    queryKey: getApiV2PackageTypetoBundlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.PackageTypetoBundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PackageTypetoBundles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackageTypetoBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PackageTypetoBundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PackageTypetoBundles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackageTypetoBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PackageTypetoBundlesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2PackageTypetoBundlesMutationKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'PUT'] as const
}

export function getPutApiV2PackageTypetoBundlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[0]
      options?: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PackageTypetoBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypetoBundles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[0]
          options?: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2PackageTypetoBundlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2PackageTypetoBundlesMutationKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'POST'] as const
}

export function getPostApiV2PackageTypetoBundlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[0]
      options?: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PackageTypetoBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypetoBundles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[0]
          options?: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2PackageTypetoBundlesMutationOptions<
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

export function getDeleteApiV2PackageTypetoBundlesMutationKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'DELETE'] as const
}

export function getDeleteApiV2PackageTypetoBundlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[0]
      options: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PackageTypetoBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypetoBundles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[0]
          options: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2PackageTypetoBundlesMutationOptions<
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

export function getApiV2PackagesQueryKey(
  options?: Parameters<typeof client.api.v2.Packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Packages', keyArgs] as const
}

export function getApiV2PackagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Packages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PackagesQueryKey>
  >({
    queryKey: getApiV2PackagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Packages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PackagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Packages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PackagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2PackagesMutationKey() {
  return ['api', '/api/v2/Packages', 'POST'] as const
}

export function getPostApiV2PackagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Packages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Packages.post>[0]
      options?: Parameters<typeof client.api.v2.Packages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Packages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Packages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Packages.post>[0]
          options?: Parameters<typeof client.api.v2.Packages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2PackagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PackagesIDQueryKey(params: Parameters<typeof client.api.v2.Packages>[0]) {
  return ['api', '/api/v2/Packages/{ID}', params] as const
}

export function getApiV2PackagesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Packages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PackagesIDQueryKey>
  >({
    queryKey: getApiV2PackagesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Packages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PackagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackagesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PackagesIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PackagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PackagesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PackagesIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2PackagesIDMutationKey() {
  return ['api', '/api/v2/Packages/{ID}', 'PUT'] as const
}

export function getPutApiV2PackagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Packages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PackagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Packages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2PackagesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PackagesIDMutationKey() {
  return ['api', '/api/v2/Packages/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2PackagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Packages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PackagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Packages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Packages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2PackagesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PermissionsQueryKey(
  options?: Parameters<typeof client.api.v2.Permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Permissions', keyArgs] as const
}

export function getApiV2PermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PermissionsQueryKey>
  >({
    queryKey: getApiV2PermissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Permissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Permissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2PermissionsMutationKey() {
  return ['api', '/api/v2/Permissions', 'POST'] as const
}

export function getPostApiV2PermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Permissions.post>[0]
      options?: Parameters<typeof client.api.v2.Permissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Permissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Permissions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Permissions.post>[0]
          options?: Parameters<typeof client.api.v2.Permissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2PermissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PermissionsIdQueryKey(
  params: Parameters<typeof client.api.v2.Permissions>[0],
) {
  return ['api', '/api/v2/Permissions/{id}', params] as const
}

export function getApiV2PermissionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PermissionsIdQueryKey>
  >({
    queryKey: getApiV2PermissionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Permissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PermissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PermissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PermissionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PermissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PermissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PermissionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2PermissionsIdMutationKey() {
  return ['api', '/api/v2/Permissions/{id}', 'PUT'] as const
}

export function getPutApiV2PermissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PermissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Permissions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2PermissionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PermissionsIdMutationKey() {
  return ['api', '/api/v2/Permissions/{id}', 'DELETE'] as const
}

export function getDeleteApiV2PermissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PermissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Permissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Permissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2PermissionsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PriorityPackagesQueryKey(
  options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PriorityPackages', keyArgs] as const
}

export function getApiV2PriorityPackagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PriorityPackagesQueryKey>
  >({
    queryKey: getApiV2PriorityPackagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.PriorityPackages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PriorityPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PriorityPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PriorityPackagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2PriorityPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PriorityPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PriorityPackagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2PriorityPackagesMutationKey() {
  return ['api', '/api/v2/PriorityPackages', 'POST'] as const
}

export function getPostApiV2PriorityPackagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.PriorityPackages.post>[0]
      options?: Parameters<typeof client.api.v2.PriorityPackages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PriorityPackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PriorityPackages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PriorityPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.PriorityPackages.post>[0]
          options?: Parameters<typeof client.api.v2.PriorityPackages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2PriorityPackagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PriorityPackagesIDQueryKey(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
) {
  return ['api', '/api/v2/PriorityPackages/{ID}', params] as const
}

export function getApiV2PriorityPackagesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PriorityPackagesIDQueryKey>
  >({
    queryKey: getApiV2PriorityPackagesIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .PriorityPackages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2PriorityPackagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PriorityPackagesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2PriorityPackagesIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2PriorityPackagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PriorityPackagesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2PriorityPackagesIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2PriorityPackagesIDMutationKey() {
  return ['api', '/api/v2/PriorityPackages/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2PriorityPackagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.PriorityPackages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PriorityPackagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PriorityPackages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PriorityPackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.PriorityPackages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2PriorityPackagesIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ReleasesQueryKey(
  options?: Parameters<typeof client.api.v2.Releases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Releases', keyArgs] as const
}

export function getApiV2ReleasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Releases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReleasesQueryKey>
  >({
    queryKey: getApiV2ReleasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Releases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Releases<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Releases<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2ReleasesMutationKey() {
  return ['api', '/api/v2/Releases', 'POST'] as const
}

export function getPostApiV2ReleasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Releases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Releases.post>[0]
      options?: Parameters<typeof client.api.v2.Releases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Releases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Releases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Releases.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Releases.post>[0]
          options?: Parameters<typeof client.api.v2.Releases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ReleasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ReleasesReleaseIdQueryKey(
  params: Parameters<typeof client.api.v2.Releases>[0],
) {
  return ['api', '/api/v2/Releases/{ReleaseId}', params] as const
}

export function getApiV2ReleasesReleaseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Releases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReleasesReleaseIdQueryKey>
  >({
    queryKey: getApiV2ReleasesReleaseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Releases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReleasesReleaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReleasesReleaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Releases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ReleasesReleaseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ReleasesReleaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReleasesReleaseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Releases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ReleasesReleaseIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2ReleasesReleaseIdBundleBundleIdMutationKey() {
  return ['api', '/api/v2/Releases/{ReleaseId}/Bundle/{BundleId}', 'POST'] as const
}

export function getPostApiV2ReleasesReleaseIdBundleBundleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ReleasesReleaseIdBundleBundleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Releases(params)
        .Bundle(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ReleasesReleaseIdBundleBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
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
  const mutationDefaults = getPostApiV2ReleasesReleaseIdBundleBundleIdMutationOptions<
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

export function getDeleteApiV2ReleasesReleaseIdBundleBundleIdMutationKey() {
  return ['api', '/api/v2/Releases/{ReleaseId}/Bundle/{BundleId}', 'DELETE'] as const
}

export function getDeleteApiV2ReleasesReleaseIdBundleBundleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ReleasesReleaseIdBundleBundleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Releases(params)
        .Bundle(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ReleasesReleaseIdBundleBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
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
  const mutationDefaults = getDeleteApiV2ReleasesReleaseIdBundleBundleIdMutationOptions<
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

export function getPutApiV2ReleasesReleaseIdMutationKey() {
  return ['api', '/api/v2/Releases/{releaseId}', 'PUT'] as const
}

export function getPutApiV2ReleasesReleaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Releases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ReleasesReleaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Releases(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ReleasesReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Releases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ReleasesReleaseIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ReportingBundleStatusSummaryQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/BundleStatusSummary', keyArgs] as const
}

export function getApiV2ReportingBundleStatusSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingBundleStatusSummaryQueryKey>
  >({
    queryKey: getApiV2ReportingBundleStatusSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.BundleStatusSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingBundleStatusSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingBundleStatusSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2ReportingBundleStatusSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingBundleStatusSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingBundleStatusSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2ReportingBundleStatusSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ReportingBundlesInUpdateGroupQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/BundlesInUpdateGroup', keyArgs] as const
}

export function getApiV2ReportingBundlesInUpdateGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingBundlesInUpdateGroupQueryKey>
  >({
    queryKey: getApiV2ReportingBundlesInUpdateGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.BundlesInUpdateGroup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingBundlesInUpdateGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingBundlesInUpdateGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2ReportingBundlesInUpdateGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingBundlesInUpdateGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingBundlesInUpdateGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2ReportingBundlesInUpdateGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ReportingClientInfoQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/ClientInfo', keyArgs] as const
}

export function getApiV2ReportingClientInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingClientInfoQueryKey>
  >({
    queryKey: getApiV2ReportingClientInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.ClientInfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingClientInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingClientInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2ReportingClientInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingClientInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingClientInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2ReportingClientInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/CurrentPackagesInUpdateGroup', keyArgs] as const
}

export function getApiV2ReportingCurrentPackagesInUpdateGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey>
  >({
    queryKey: getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingCurrentPackagesInUpdateGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2ReportingCurrentPackagesInUpdateGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingCurrentPackagesInUpdateGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2ReportingCurrentPackagesInUpdateGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ReportingGetClientQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/GetClient', keyArgs] as const
}

export function getApiV2ReportingGetClientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingGetClientQueryKey>
  >({
    queryKey: getApiV2ReportingGetClientQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.GetClient.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingGetClient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingGetClientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2ReportingGetClientQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingGetClient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingGetClientQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2ReportingGetClientQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ReportingGetSubscriptionsQueryKey(
  options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/GetSubscriptions', keyArgs] as const
}

export function getApiV2ReportingGetSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingGetSubscriptionsQueryKey>
  >({
    queryKey: getApiV2ReportingGetSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.GetSubscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingGetSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingGetSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ReportingGetSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingGetSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingGetSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ReportingGetSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ReportingPackageStatusSummaryQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/PackageStatusSummary', keyArgs] as const
}

export function getApiV2ReportingPackageStatusSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingPackageStatusSummaryQueryKey>
  >({
    queryKey: getApiV2ReportingPackageStatusSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.PackageStatusSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingPackageStatusSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingPackageStatusSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2ReportingPackageStatusSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingPackageStatusSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingPackageStatusSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2ReportingPackageStatusSummaryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ReportingRegisteredClientsQueryKey(
  options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/RegisteredClients', keyArgs] as const
}

export function getApiV2ReportingRegisteredClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingRegisteredClientsQueryKey>
  >({
    queryKey: getApiV2ReportingRegisteredClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.RegisteredClients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingRegisteredClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingRegisteredClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ReportingRegisteredClientsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingRegisteredClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingRegisteredClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ReportingRegisteredClientsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ReportingUpdateGroupsQueryKey(
  options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/UpdateGroups', keyArgs] as const
}

export function getApiV2ReportingUpdateGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingUpdateGroupsQueryKey>
  >({
    queryKey: getApiV2ReportingUpdateGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.UpdateGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingUpdateGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingUpdateGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ReportingUpdateGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingUpdateGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingUpdateGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ReportingUpdateGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ReportingUpdateMetricsQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/UpdateMetrics', keyArgs] as const
}

export function getApiV2ReportingUpdateMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ReportingUpdateMetricsQueryKey>
  >({
    queryKey: getApiV2ReportingUpdateMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Reporting.UpdateMetrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ReportingUpdateMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingUpdateMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2ReportingUpdateMetricsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ReportingUpdateMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ReportingUpdateMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2ReportingUpdateMetricsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2RolesQueryKey(options?: Parameters<typeof client.api.v2.Roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles', keyArgs] as const
}

export function getApiV2RolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RolesQueryKey>
  >({
    queryKey: getApiV2RolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Roles<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2RolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Roles<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2RolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2RolesMutationKey() {
  return ['api', '/api/v2/Roles', 'POST'] as const
}

export function getPostApiV2RolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Roles.post>[0]
      options?: Parameters<typeof client.api.v2.Roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2RolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Roles.post>[0]
          options?: Parameters<typeof client.api.v2.Roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2RolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2RolesIdQueryKey(params: Parameters<typeof client.api.v2.Roles>[0]) {
  return ['api', '/api/v2/Roles/{id}', params] as const
}

export function getApiV2RolesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RolesIdQueryKey>
  >({
    queryKey: getApiV2RolesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2RolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RolesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2RolesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2RolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RolesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2RolesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2RolesIdMutationKey() {
  return ['api', '/api/v2/Roles/{id}', 'PUT'] as const
}

export function getPutApiV2RolesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2RolesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2RolesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2RolesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2RolesIdMutationKey() {
  return ['api', '/api/v2/Roles/{id}', 'DELETE'] as const
}

export function getDeleteApiV2RolesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2RolesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2RolesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2RolesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2RolesIdPermissionsQueryKey(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles/{id}/Permissions', params, keyArgs] as const
}

export function getApiV2RolesIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RolesIdPermissionsQueryKey>
  >({
    queryKey: getApiV2RolesIdPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Roles(params)
        .Permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2RolesIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RolesIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2RolesIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2RolesIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RolesIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2RolesIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2RolesIdPermissionsMutationKey() {
  return ['api', '/api/v2/Roles/{id}/Permissions', 'PUT'] as const
}

export function getPutApiV2RolesIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2RolesIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles(params).Permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2RolesIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2RolesIdPermissionsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2RolesIdUsersQueryKey(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles/{id}/Users', params, keyArgs] as const
}

export function getApiV2RolesIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2RolesIdUsersQueryKey>
  >({
    queryKey: getApiV2RolesIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Roles(params)
        .Users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2RolesIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RolesIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2RolesIdUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2RolesIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2RolesIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2RolesIdUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2RolesIdUsersMutationKey() {
  return ['api', '/api/v2/Roles/{id}/Users', 'PUT'] as const
}

export function getPutApiV2RolesIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2RolesIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles(params).Users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2RolesIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2RolesIdUsersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2StringDefinitionsQueryKey(
  options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringDefinitions', keyArgs] as const
}

export function getApiV2StringDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StringDefinitionsQueryKey>
  >({
    queryKey: getApiV2StringDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.StringDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2StringDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StringDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2StringDefinitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2StringDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StringDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2StringDefinitionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2StringDefinitionsBatchMutationKey() {
  return ['api', '/api/v2/StringDefinitions/Batch', 'PUT'] as const
}

export function getPutApiV2StringDefinitionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2StringDefinitionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.StringDefinitions.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2StringDefinitionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[0]
          options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2StringDefinitionsBatchMutationOptions<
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

export function getPostApiV2StringDefinitionsBatchMutationKey() {
  return ['api', '/api/v2/StringDefinitions/Batch', 'POST'] as const
}

export function getPostApiV2StringDefinitionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[0]
      options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2StringDefinitionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.StringDefinitions.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2StringDefinitionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[0]
          options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2StringDefinitionsBatchMutationOptions<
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

export function getApiV2StringDefinitionsIDQueryKey(
  params: Parameters<typeof client.api.v2.StringDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringDefinitions/{ID}', params, keyArgs] as const
}

export function getApiV2StringDefinitionsIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StringDefinitionsIDQueryKey>
  >({
    queryKey: getApiV2StringDefinitionsIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .StringDefinitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2StringDefinitionsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringDefinitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StringDefinitionsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2StringDefinitionsIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2StringDefinitionsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringDefinitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StringDefinitionsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2StringDefinitionsIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2StringTranslationsQueryKey(
  options?: Parameters<typeof client.api.v2.StringTranslations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringTranslations', keyArgs] as const
}

export function getApiV2StringTranslationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.StringTranslations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StringTranslationsQueryKey>
  >({
    queryKey: getApiV2StringTranslationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.StringTranslations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2StringTranslations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StringTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.StringTranslations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2StringTranslationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2StringTranslations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StringTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.StringTranslations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2StringTranslationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2StringTranslationsBatchMutationKey() {
  return ['api', '/api/v2/StringTranslations/Batch', 'PUT'] as const
}

export function getPutApiV2StringTranslationsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2StringTranslationsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.StringTranslations.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2StringTranslationsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[0]
          options?: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2StringTranslationsBatchMutationOptions<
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

export function getApiV2StringTranslationsStringIdLanguageIdQueryKey(
  params: Parameters<typeof client.api.v2.StringTranslations>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0],
) {
  return ['api', '/api/v2/StringTranslations/{stringId}/{languageId}', params, params2] as const
}

export function getApiV2StringTranslationsStringIdLanguageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.StringTranslations>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StringTranslationsStringIdLanguageIdQueryKey>
  >({
    queryKey: getApiV2StringTranslationsStringIdLanguageIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .StringTranslations(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2StringTranslationsStringIdLanguageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StringTranslationsStringIdLanguageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2StringTranslationsStringIdLanguageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2StringTranslationsStringIdLanguageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StringTranslationsStringIdLanguageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2StringTranslationsStringIdLanguageIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2StringTranslationsStringIdLanguageIdMutationKey() {
  return ['api', '/api/v2/StringTranslations/{stringId}/{languageId}', 'PUT'] as const
}

export function getPutApiV2StringTranslationsStringIdLanguageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.StringTranslations>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2StringTranslationsStringIdLanguageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .StringTranslations(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2StringTranslationsStringIdLanguageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.StringTranslations>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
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
  const mutationDefaults = getPutApiV2StringTranslationsStringIdLanguageIdMutationOptions<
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

export function getApiV2TranslationKeysQueryKey(
  options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationKeys', keyArgs] as const
}

export function getApiV2TranslationKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationKeysQueryKey>
  >({
    queryKey: getApiV2TranslationKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.TranslationKeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TranslationKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TranslationKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2TranslationKeysMutationKey() {
  return ['api', '/api/v2/TranslationKeys', 'POST'] as const
}

export function getPostApiV2TranslationKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.TranslationKeys.post>[0]
      options?: Parameters<typeof client.api.v2.TranslationKeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TranslationKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TranslationKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.TranslationKeys.post>[0]
          options?: Parameters<typeof client.api.v2.TranslationKeys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2TranslationKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationKeysIDQueryKey(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
) {
  return ['api', '/api/v2/TranslationKeys/{ID}', params] as const
}

export function getApiV2TranslationKeysIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationKeysIDQueryKey>
  >({
    queryKey: getApiV2TranslationKeysIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .TranslationKeys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationKeysID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationKeysIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TranslationKeysIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationKeysID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationKeysIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TranslationKeysIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2TranslationKeysIDMutationKey() {
  return ['api', '/api/v2/TranslationKeys/{ID}', 'PUT'] as const
}

export function getPutApiV2TranslationKeysIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationKeys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationKeysIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationKeys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationKeysID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationKeys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2TranslationKeysIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationRequestsQueryKey(
  options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationRequests', keyArgs] as const
}

export function getApiV2TranslationRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationRequestsQueryKey>
  >({
    queryKey: getApiV2TranslationRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.TranslationRequests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TranslationRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TranslationRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2TranslationRequestsMutationKey() {
  return ['api', '/api/v2/TranslationRequests', 'POST'] as const
}

export function getPostApiV2TranslationRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.TranslationRequests.post>[0]
      options?: Parameters<typeof client.api.v2.TranslationRequests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TranslationRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationRequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TranslationRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.TranslationRequests.post>[0]
          options?: Parameters<typeof client.api.v2.TranslationRequests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2TranslationRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationRequestsIdQueryKey(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
) {
  return ['api', '/api/v2/TranslationRequests/{Id}', params] as const
}

export function getApiV2TranslationRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationRequestsIdQueryKey>
  >({
    queryKey: getApiV2TranslationRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .TranslationRequests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TranslationRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TranslationRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2TranslationRequestsIdMutationKey() {
  return ['api', '/api/v2/TranslationRequests/{Id}', 'PUT'] as const
}

export function getPutApiV2TranslationRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationRequests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationRequests(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2TranslationRequestsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV2TranslationRequestsIdStringsMutationKey() {
  return ['api', '/api/v2/TranslationRequests/{Id}/Strings', 'PUT'] as const
}

export function getPutApiV2TranslationRequestsIdStringsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationRequests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationRequestsIdStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationRequests(params)
        .Strings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationRequestsIdStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationRequests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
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
  const mutationDefaults = getPutApiV2TranslationRequestsIdStringsMutationOptions<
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

export function getPutApiV2TranslationSetAttributesBatchMutationKey() {
  return ['api', '/api/v2/TranslationSetAttributes/Batch', 'PUT'] as const
}

export function getPutApiV2TranslationSetAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationSetAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationSetAttributes.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationSetAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[0]
          options?: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2TranslationSetAttributesBatchMutationOptions<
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

export function getPutApiV2TranslationSetAttributesIDMutationKey() {
  return ['api', '/api/v2/TranslationSetAttributes/{ID}', 'PUT'] as const
}

export function getPutApiV2TranslationSetAttributesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationSetAttributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationSetAttributesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSetAttributes(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationSetAttributesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationSetAttributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2TranslationSetAttributesIDMutationOptions<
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

export function getDeleteApiV2TranslationSetAttributesIDMutationKey() {
  return ['api', '/api/v2/TranslationSetAttributes/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2TranslationSetAttributesIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationSetAttributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2TranslationSetAttributesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSetAttributes(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2TranslationSetAttributesID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationSetAttributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']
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
  const mutationDefaults = getDeleteApiV2TranslationSetAttributesIDMutationOptions<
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

export function getApiV2TranslationSetsQueryKey(
  options?: Parameters<typeof client.api.v2.TranslationSets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets', keyArgs] as const
}

export function getApiV2TranslationSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.TranslationSets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationSetsQueryKey>
  >({
    queryKey: getApiV2TranslationSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.TranslationSets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationSets<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationSets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TranslationSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationSets<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationSets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TranslationSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2TranslationSetsIDQueryKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}', params, keyArgs] as const
}

export function getApiV2TranslationSetsIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationSetsIDQueryKey>
  >({
    queryKey: getApiV2TranslationSetsIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationSetsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TranslationSetsIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationSetsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TranslationSetsIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2TranslationSetsIDMutationKey() {
  return ['api', '/api/v2/TranslationSets/{ID}', 'PUT'] as const
}

export function getPutApiV2TranslationSetsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationSets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationSetsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationSets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationSetsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2TranslationSetsIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationSetsIDAttributesQueryKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes', params, keyArgs] as const
}

export function getApiV2TranslationSetsIDAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationSetsIDAttributesQueryKey>
  >({
    queryKey: getApiV2TranslationSetsIDAttributesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(params)
        .Attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationSetsIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TranslationSetsIDAttributesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationSetsIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TranslationSetsIDAttributesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2TranslationSetsIDAttributesMutationKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes', 'POST'] as const
}

export function getPostApiV2TranslationSetsIDAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationSets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TranslationSetsIDAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(params)
        .Attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TranslationSetsIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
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
  const mutationDefaults = getPostApiV2TranslationSetsIDAttributesMutationOptions<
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

export function getPostApiV2TranslationSetsIDAttributesBatchMutationKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes/Batch', 'POST'] as const
}

export function getPostApiV2TranslationSetsIDAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationSets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TranslationSetsIDAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(params)
        .Attributes.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TranslationSetsIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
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
  const mutationDefaults = getPostApiV2TranslationSetsIDAttributesBatchMutationOptions<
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

export function getApiV2TranslationSetsIDSourceStringsQueryKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/SourceStrings', params, keyArgs] as const
}

export function getApiV2TranslationSetsIDSourceStringsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationSetsIDSourceStringsQueryKey>
  >({
    queryKey: getApiV2TranslationSetsIDSourceStringsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(params)
        .SourceStrings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationSetsIDSourceStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDSourceStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TranslationSetsIDSourceStringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationSetsIDSourceStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDSourceStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TranslationSetsIDSourceStringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2TranslationSetsIDStatisticsQueryKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
) {
  return ['api', '/api/v2/TranslationSets/{ID}/Statistics', params] as const
}

export function getApiV2TranslationSetsIDStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationSetsIDStatisticsQueryKey>
  >({
    queryKey: getApiV2TranslationSetsIDStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(params)
        .Statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationSetsIDStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TranslationSetsIDStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationSetsIDStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TranslationSetsIDStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2TranslationSetsIDStringsQueryKey(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/Strings', params, keyArgs] as const
}

export function getApiV2TranslationSetsIDStringsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TranslationSetsIDStringsQueryKey>
  >({
    queryKey: getApiV2TranslationSetsIDStringsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(params)
        .Strings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2TranslationSetsIDStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2TranslationSetsIDStringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2TranslationSetsIDStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TranslationSetsIDStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2TranslationSetsIDStringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2TranslationSetsIDStringsMutationKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Strings', 'PUT'] as const
}

export function getPutApiV2TranslationSetsIDStringsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.TranslationSets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationSetsIDStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationSets(params).Strings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationSetsIDStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.TranslationSets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']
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
  const mutationDefaults = getPutApiV2TranslationSetsIDStringsMutationOptions<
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

export function getApiV2UpdateGroupClientRelationshipsQueryKey(
  options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroupClientRelationships', keyArgs] as const
}

export function getApiV2UpdateGroupClientRelationshipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UpdateGroupClientRelationshipsQueryKey>
  >({
    queryKey: getApiV2UpdateGroupClientRelationshipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.UpdateGroupClientRelationships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UpdateGroupClientRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupClientRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UpdateGroupClientRelationshipsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UpdateGroupClientRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupClientRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UpdateGroupClientRelationshipsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2UpdateGroupClientRelationshipsMutationKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships', 'PUT'] as const
}

export function getPutApiV2UpdateGroupClientRelationshipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[0]
      options: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupClientRelationshipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupClientRelationships.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupClientRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[0]
          options: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2UpdateGroupClientRelationshipsMutationOptions<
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

export function getPostApiV2UpdateGroupClientRelationshipsMutationKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships', 'POST'] as const
}

export function getPostApiV2UpdateGroupClientRelationshipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupClientRelationshipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupClientRelationships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroupClientRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[0]
          options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2UpdateGroupClientRelationshipsMutationOptions<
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

export function getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
) {
  return ['api', '/api/v2/UpdateGroupClientRelationships/{RelationshipID}', params] as const
}

export function getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey>
  >({
    queryKey: getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .UpdateGroupClientRelationships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UpdateGroupClientRelationshipsRelationshipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UpdateGroupClientRelationshipsRelationshipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2UpdateGroupClientRelationshipsRelationshipIDMutationKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships/{RelationshipID}', 'PUT'] as const
}

export function getPutApiV2UpdateGroupClientRelationshipsRelationshipIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupClientRelationshipsRelationshipIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroupClientRelationships(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupClientRelationshipsRelationshipID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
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
  const mutationDefaults = getPutApiV2UpdateGroupClientRelationshipsRelationshipIDMutationOptions<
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

export function getApiV2UpdateGroupSubscriptionsQueryKey(
  options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroupSubscriptions', keyArgs] as const
}

export function getApiV2UpdateGroupSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UpdateGroupSubscriptionsQueryKey>
  >({
    queryKey: getApiV2UpdateGroupSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.UpdateGroupSubscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UpdateGroupSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UpdateGroupSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UpdateGroupSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UpdateGroupSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2UpdateGroupSubscriptionsMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions', 'POST'] as const
}

export function getPostApiV2UpdateGroupSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupSubscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[0]
          options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2UpdateGroupSubscriptionsMutationOptions<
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

export function getPutApiV2UpdateGroupSubscriptionsBatchMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/Batch', 'PUT'] as const
}

export function getPutApiV2UpdateGroupSubscriptionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupSubscriptionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupSubscriptions.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupSubscriptionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[0]
          options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2UpdateGroupSubscriptionsBatchMutationOptions<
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

export function getPostApiV2UpdateGroupSubscriptionsBatchMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/Batch', 'POST'] as const
}

export function getPostApiV2UpdateGroupSubscriptionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupSubscriptionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupSubscriptions.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroupSubscriptionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[0]
          options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2UpdateGroupSubscriptionsBatchMutationOptions<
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

export function getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
) {
  return ['api', '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}', params] as const
}

export function getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey>
  >({
    queryKey: getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .UpdateGroupSubscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}', 'PUT'] as const
}

export function getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroupSubscriptions(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[1]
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
    getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationOptions<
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

export function getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}', 'DELETE'] as const
}

export function getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroupSubscriptions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']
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
    getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationOptions<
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

export function getApiV2UpdateGroupsQueryKey(
  options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroups', keyArgs] as const
}

export function getApiV2UpdateGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UpdateGroupsQueryKey>
  >({
    queryKey: getApiV2UpdateGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.UpdateGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UpdateGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UpdateGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2UpdateGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UpdateGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2UpdateGroupsMutationKey() {
  return ['api', '/api/v2/UpdateGroups', 'POST'] as const
}

export function getPostApiV2UpdateGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroups.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.UpdateGroups.post>[0]
          options?: Parameters<typeof client.api.v2.UpdateGroups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2UpdateGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UpdateGroupsIDQueryKey(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
) {
  return ['api', '/api/v2/UpdateGroups/{ID}', params] as const
}

export function getApiV2UpdateGroupsIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UpdateGroupsIDQueryKey>
  >({
    queryKey: getApiV2UpdateGroupsIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UpdateGroupsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UpdateGroupsIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UpdateGroupsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupsIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UpdateGroupsIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2UpdateGroupsIDMutationKey() {
  return ['api', '/api/v2/UpdateGroups/{ID}', 'PUT'] as const
}

export function getPutApiV2UpdateGroupsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.UpdateGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2UpdateGroupsIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2UpdateGroupsIDMutationKey() {
  return ['api', '/api/v2/UpdateGroups/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2UpdateGroupsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.UpdateGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UpdateGroupsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UpdateGroupsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2UpdateGroupsIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UpdateGroupsIDBundlesQueryKey(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroups/{ID}/Bundles', params, keyArgs] as const
}

export function getApiV2UpdateGroupsIDBundlesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UpdateGroupsIDBundlesQueryKey>
  >({
    queryKey: getApiV2UpdateGroupsIDBundlesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(params)
        .Bundles.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UpdateGroupsIDBundles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupsIDBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV2UpdateGroupsIDBundlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UpdateGroupsIDBundles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateGroupsIDBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV2UpdateGroupsIDBundlesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2UpdateGroupsIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/UpdateGroups/{id}/Users/{userID}', 'POST'] as const
}

export function getPostApiV2UpdateGroupsIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupsIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(params)
        .Users(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroupsIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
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
  const mutationDefaults = getPostApiV2UpdateGroupsIdUsersUserIDMutationOptions<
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

export function getDeleteApiV2UpdateGroupsIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/UpdateGroups/{id}/Users/{userID}', 'DELETE'] as const
}

export function getDeleteApiV2UpdateGroupsIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UpdateGroupsIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(params)
        .Users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UpdateGroupsIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UpdateGroups>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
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
  const mutationDefaults = getDeleteApiV2UpdateGroupsIdUsersUserIDMutationOptions<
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

export function getApiV2UpdateSystemQueryKey(
  options: Parameters<typeof client.api.v2.UpdateSystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateSystem', keyArgs] as const
}

export function getApiV2UpdateSystemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>['error'], null>,
>(options: Parameters<typeof client.api.v2.UpdateSystem.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UpdateSystemQueryKey>
  >({
    queryKey: getApiV2UpdateSystemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.UpdateSystem.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UpdateSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateSystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.UpdateSystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV2UpdateSystemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2UpdateSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UpdateSystemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.UpdateSystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV2UpdateSystemQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2UserContentDefinitionsQueryKey(
  options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UserContentDefinitions', keyArgs] as const
}

export function getApiV2UserContentDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UserContentDefinitionsQueryKey>
  >({
    queryKey: getApiV2UserContentDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.UserContentDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UserContentDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UserContentDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UserContentDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UserContentDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UserContentDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UserContentDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV2UserContentDefinitionsMutationKey() {
  return ['api', '/api/v2/UserContentDefinitions', 'POST'] as const
}

export function getPostApiV2UserContentDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UserContentDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.UserContentDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UserContentDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UserContentDefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UserContentDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.UserContentDefinitions.post>[0]
          options?: Parameters<typeof client.api.v2.UserContentDefinitions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2UserContentDefinitionsMutationOptions<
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

export function getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
) {
  return ['api', '/api/v2/UserContentDefinitions/{userContentDefinitionID}', params] as const
}

export function getApiV2UserContentDefinitionsUserContentDefinitionIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey>
  >({
    queryKey: getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .UserContentDefinitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UserContentDefinitionsUserContentDefinitionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UserContentDefinitionsUserContentDefinitionIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UserContentDefinitionsUserContentDefinitionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UserContentDefinitionsUserContentDefinitionIDQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDMutationKey() {
  return ['api', '/api/v2/UserContentDefinitions/{userContentDefinitionID}', 'DELETE'] as const
}

export function getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.UserContentDefinitions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UserContentDefinitions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UserContentDefinitionsUserContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.UserContentDefinitions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[1]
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
    getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDMutationOptions<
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

export function getApiV2UsersQueryKey(options?: Parameters<typeof client.api.v2.Users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users', keyArgs] as const
}

export function getApiV2UsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersQueryKey>
  >({
    queryKey: getApiV2UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2UsersMutationKey() {
  return ['api', '/api/v2/Users', 'POST'] as const
}

export function getPostApiV2UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Users.post>[0]
      options?: Parameters<typeof client.api.v2.Users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Users.post>[0]
          options?: Parameters<typeof client.api.v2.Users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersCurrentQueryKey() {
  return ['api', '/api/v2/Users/Current'] as const
}

export function getApiV2UsersCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Users.Current.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersCurrentQueryKey>
  >({
    queryKey: getApiV2UsersCurrentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Users.Current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UsersCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2UsersCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UsersCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2UsersCurrentMutationKey() {
  return ['api', '/api/v2/Users/Current', 'PUT'] as const
}

export function getPutApiV2UsersCurrentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Users.Current.put>[0]
      options?: Parameters<typeof client.api.v2.Users.Current.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UsersCurrentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users.Current.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UsersCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Users.Current.put>[0]
          options?: Parameters<typeof client.api.v2.Users.Current.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2UsersCurrentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersCurrentPermissionsQueryKey(
  options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/Current/Permissions', keyArgs] as const
}

export function getApiV2UsersCurrentPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersCurrentPermissionsQueryKey>
  >({
    queryKey: getApiV2UsersCurrentPermissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Users.Current.Permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersCurrentPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersCurrentPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UsersCurrentPermissionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UsersCurrentPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersCurrentPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UsersCurrentPermissionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2UsersCurrentRolesQueryKey(
  options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/Current/Roles', keyArgs] as const
}

export function getApiV2UsersCurrentRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersCurrentRolesQueryKey>
  >({
    queryKey: getApiV2UsersCurrentRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Users.Current.Roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersCurrentRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersCurrentRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UsersCurrentRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2UsersCurrentRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersCurrentRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UsersCurrentRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2UsersIdQueryKey(params: Parameters<typeof client.api.v2.Users>[0]) {
  return ['api', '/api/v2/Users/{id}', params] as const
}

export function getApiV2UsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersIdQueryKey>
  >({
    queryKey: getApiV2UsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2UsersIdMutationKey() {
  return ['api', '/api/v2/Users/{id}', 'PUT'] as const
}

export function getPutApiV2UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2UsersIdMutationKey() {
  return ['api', '/api/v2/Users/{id}', 'DELETE'] as const
}

export function getDeleteApiV2UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersIdPermissionsQueryKey(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/{id}/Permissions', params, keyArgs] as const
}

export function getApiV2UsersIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersIdPermissionsQueryKey>
  >({
    queryKey: getApiV2UsersIdPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Users(params)
        .Permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UsersIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UsersIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UsersIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2UsersIdRolesQueryKey(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/{id}/Roles', params, keyArgs] as const
}

export function getApiV2UsersIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersIdRolesQueryKey>
  >({
    queryKey: getApiV2UsersIdRolesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Users(params)
        .Roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UsersIdRolesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2UsersIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UsersIdRolesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2UsersIdRolesMutationKey() {
  return ['api', '/api/v2/Users/{id}/Roles', 'PUT'] as const
}

export function getPutApiV2UsersIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UsersIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users(params).Roles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UsersIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2UsersIdRolesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2VoucherHistoryQueryKey(
  options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/VoucherHistory', keyArgs] as const
}

export function getApiV2VoucherHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VoucherHistoryQueryKey>
  >({
    queryKey: getApiV2VoucherHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.VoucherHistory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2VoucherHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VoucherHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2VoucherHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2VoucherHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VoucherHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2VoucherHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2VouchersQueryKey(
  options?: Parameters<typeof client.api.v2.Vouchers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers', keyArgs] as const
}

export function getApiV2VouchersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.Vouchers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VouchersQueryKey>
  >({
    queryKey: getApiV2VouchersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.Vouchers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Vouchers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VouchersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Vouchers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2VouchersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Vouchers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VouchersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Vouchers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2VouchersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2VouchersMutationKey() {
  return ['api', '/api/v2/Vouchers', 'POST'] as const
}

export function getPostApiV2VouchersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Vouchers.post>[0]
      options?: Parameters<typeof client.api.v2.Vouchers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2VouchersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Vouchers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Vouchers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.Vouchers.post>[0]
          options?: Parameters<typeof client.api.v2.Vouchers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2VouchersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2VouchersVoucherCodeQueryKey(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers/{VoucherCode}', params, keyArgs] as const
}

export function getApiV2VouchersVoucherCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VouchersVoucherCodeQueryKey>
  >({
    queryKey: getApiV2VouchersVoucherCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Vouchers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2VouchersVoucherCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VouchersVoucherCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2VouchersVoucherCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2VouchersVoucherCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VouchersVoucherCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2VouchersVoucherCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2VouchersVoucherCodeMutationKey() {
  return ['api', '/api/v2/Vouchers/{VoucherCode}', 'PUT'] as const
}

export function getPutApiV2VouchersVoucherCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Vouchers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2VouchersVoucherCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Vouchers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2VouchersVoucherCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2VouchersVoucherCodeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2VouchersVoucherCodeMutationKey() {
  return ['api', '/api/v2/Vouchers/{VoucherCode}', 'DELETE'] as const
}

export function getDeleteApiV2VouchersVoucherCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.Vouchers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2VouchersVoucherCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Vouchers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2VouchersVoucherCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2VouchersVoucherCodeMutationOptions<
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

export function getApiV2VouchersVoucherCodeVoucherHistoryQueryKey(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers/{VoucherCode}/VoucherHistory', params, keyArgs] as const
}

export function getApiV2VouchersVoucherCodeVoucherHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2VouchersVoucherCodeVoucherHistoryQueryKey>
  >({
    queryKey: getApiV2VouchersVoucherCodeVoucherHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .Vouchers(params)
        .VoucherHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2VouchersVoucherCodeVoucherHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VouchersVoucherCodeVoucherHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2VouchersVoucherCodeVoucherHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2VouchersVoucherCodeVoucherHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.Vouchers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2VouchersVoucherCodeVoucherHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2VouchersVoucherCodeVoucherHistoryQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2ActivitiesQueryKey(
  options?: Parameters<typeof client.api.v2.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activities', keyArgs] as const
}

export function getApiV2ActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ActivitiesQueryKey>
  >({
    queryKey: getApiV2ActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Activities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Activities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2ActivitiesMutationKey() {
  return ['api', '/api/v2/activities', 'POST'] as const
}

export function getPostApiV2ActivitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.activities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.activities.post>[0]
      options?: Parameters<typeof client.api.v2.activities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.activities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.activities.post>[0]
          options?: Parameters<typeof client.api.v2.activities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2ActivitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ActivitiesActivityIDQueryKey(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activities/{activityID}', params, keyArgs] as const
}

export function getApiV2ActivitiesActivityIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ActivitiesActivityIDQueryKey>
  >({
    queryKey: getApiV2ActivitiesActivityIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .activities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ActivitiesActivityID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivitiesActivityIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ActivitiesActivityIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ActivitiesActivityID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivitiesActivityIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ActivitiesActivityIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ActivitiesActivityIDMutationKey() {
  return ['api', '/api/v2/activities/{activityID}', 'PUT'] as const
}

export function getPutApiV2ActivitiesActivityIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.activities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ActivitiesActivityIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activities(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ActivitiesActivityID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ActivitiesActivityIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2ActivitiesActivityIDMutationKey() {
  return ['api', '/api/v2/activities/{activityID}', 'DELETE'] as const
}

export function getDeleteApiV2ActivitiesActivityIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.activities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ActivitiesActivityIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ActivitiesActivityID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.activities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2ActivitiesActivityIDMutationOptions<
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

export function getApiV2ActivityRunsQueryKey(
  options?: Parameters<typeof client.api.v2.activityRuns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activityRuns', keyArgs] as const
}

export function getApiV2ActivityRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.activityRuns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ActivityRunsQueryKey>
  >({
    queryKey: getApiV2ActivityRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.activityRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ActivityRuns<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivityRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.activityRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2ActivityRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2ActivityRuns<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivityRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.activityRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2ActivityRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2ActivityRunsActivityRunIDQueryKey(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
) {
  return ['api', '/api/v2/activityRuns/{activityRunID}', params] as const
}

export function getApiV2ActivityRunsActivityRunIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ActivityRunsActivityRunIDQueryKey>
  >({
    queryKey: getApiV2ActivityRunsActivityRunIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .activityRuns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ActivityRunsActivityRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivityRunsActivityRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ActivityRunsActivityRunIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ActivityRunsActivityRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivityRunsActivityRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ActivityRunsActivityRunIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ActivityRunsActivityRunIDMutationKey() {
  return ['api', '/api/v2/activityRuns/{activityRunID}', 'PUT'] as const
}

export function getPutApiV2ActivityRunsActivityRunIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.activityRuns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ActivityRunsActivityRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activityRuns(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ActivityRunsActivityRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ActivityRunsActivityRunIDMutationOptions<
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

export function getApiV2ActivityRunsActivityRunIDStatusQueryKey(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
) {
  return ['api', '/api/v2/activityRuns/{activityRunID}/status', params] as const
}

export function getApiV2ActivityRunsActivityRunIDStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2ActivityRunsActivityRunIDStatusQueryKey>
  >({
    queryKey: getApiV2ActivityRunsActivityRunIDStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .activityRuns(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2ActivityRunsActivityRunIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivityRunsActivityRunIDStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2ActivityRunsActivityRunIDStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2ActivityRunsActivityRunIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2ActivityRunsActivityRunIDStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2ActivityRunsActivityRunIDStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2ActivityRunsActivityRunIDStatusMutationKey() {
  return ['api', '/api/v2/activityRuns/{activityRunID}/status', 'PUT'] as const
}

export function getPutApiV2ActivityRunsActivityRunIDStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.activityRuns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ActivityRunsActivityRunIDStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activityRuns(params).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ActivityRunsActivityRunIDStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.activityRuns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2ActivityRunsActivityRunIDStatusMutationOptions<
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

export function getApiV2AgentsQueryKey(options?: Parameters<typeof client.api.v2.agents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/agents', keyArgs] as const
}

export function getApiV2AgentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.agents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AgentsQueryKey>
  >({
    queryKey: getApiV2AgentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Agents<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Agents<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AgentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2AgentsMutationKey() {
  return ['api', '/api/v2/agents', 'POST'] as const
}

export function getPostApiV2AgentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.agents.post>[0]
      options?: Parameters<typeof client.api.v2.agents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.agents.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.agents.post>[0]
          options?: Parameters<typeof client.api.v2.agents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2AgentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AgentsCurrentQueryKey() {
  return ['api', '/api/v2/agents/Current'] as const
}

export function getApiV2AgentsCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.agents.Current.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AgentsCurrentQueryKey>
  >({
    queryKey: getApiV2AgentsCurrentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.agents.Current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AgentsCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.Current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AgentsCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AgentsCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.Current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AgentsCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AgentsCurrentActivityRunQueryKey() {
  return ['api', '/api/v2/agents/Current/ActivityRun'] as const
}

export function getApiV2AgentsCurrentActivityRunQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v2.agents.Current.ActivityRun.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AgentsCurrentActivityRunQueryKey>
  >({
    queryKey: getApiV2AgentsCurrentActivityRunQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.agents.Current.ActivityRun.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AgentsCurrentActivityRun<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsCurrentActivityRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.Current.ActivityRun.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AgentsCurrentActivityRunQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AgentsCurrentActivityRun<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsCurrentActivityRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.Current.ActivityRun.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AgentsCurrentActivityRunQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AgentsAgentIDQueryKey(params: Parameters<typeof client.api.v2.agents>[0]) {
  return ['api', '/api/v2/agents/{agentID}', params] as const
}

export function getApiV2AgentsAgentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.agents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AgentsAgentIDQueryKey>
  >({
    queryKey: getApiV2AgentsAgentIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .agents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AgentsAgentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsAgentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AgentsAgentIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AgentsAgentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsAgentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AgentsAgentIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2AgentsAgentIDMutationKey() {
  return ['api', '/api/v2/agents/{agentID}', 'PUT'] as const
}

export function getPutApiV2AgentsAgentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AgentsAgentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AgentsAgentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2AgentsAgentIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2AgentsAgentIDMutationKey() {
  return ['api', '/api/v2/agents/{agentID}', 'DELETE'] as const
}

export function getDeleteApiV2AgentsAgentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AgentsAgentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AgentsAgentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2AgentsAgentIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AgentsAgentIDActivityRunQueryKey(
  params: Parameters<typeof client.api.v2.agents>[0],
) {
  return ['api', '/api/v2/agents/{agentID}/ActivityRun', params] as const
}

export function getApiV2AgentsAgentIDActivityRunQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AgentsAgentIDActivityRunQueryKey>
  >({
    queryKey: getApiV2AgentsAgentIDActivityRunQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .agents(params)
        .ActivityRun.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AgentsAgentIDActivityRun<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsAgentIDActivityRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2AgentsAgentIDActivityRunQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2AgentsAgentIDActivityRun<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgentsAgentIDActivityRunQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2AgentsAgentIDActivityRunQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2AgentsAgentIDActivityRunMutationKey() {
  return ['api', '/api/v2/agents/{agentID}/ActivityRun', 'PUT'] as const
}

export function getPutApiV2AgentsAgentIDActivityRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AgentsAgentIDActivityRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents(params).ActivityRun.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AgentsAgentIDActivityRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2AgentsAgentIDActivityRunMutationOptions<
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

export function getPutApiV2AgentsAgentIDStatusMutationKey() {
  return ['api', '/api/v2/agents/{agentID}/Status', 'PUT'] as const
}

export function getPutApiV2AgentsAgentIDStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.agents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AgentsAgentIDStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents(params).Status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AgentsAgentIDStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.agents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2AgentsAgentIDStatusMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2JobRunsQueryKey(options?: Parameters<typeof client.api.v2.jobRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobRuns', keyArgs] as const
}

export function getApiV2JobRunsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.jobRuns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2JobRunsQueryKey>
  >({
    queryKey: getApiV2JobRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.jobRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2JobRuns<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.jobRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2JobRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2JobRuns<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.jobRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2JobRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2JobRunsMutationKey() {
  return ['api', '/api/v2/jobRuns', 'POST'] as const
}

export function getPostApiV2JobRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.jobRuns.post>[0]
      options?: Parameters<typeof client.api.v2.jobRuns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2JobRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2JobRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.jobRuns.post>[0]
          options?: Parameters<typeof client.api.v2.jobRuns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2JobRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2JobRunsJobRunIDQueryKey(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobRuns/{jobRunID}', params, keyArgs] as const
}

export function getApiV2JobRunsJobRunIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2JobRunsJobRunIDQueryKey>
  >({
    queryKey: getApiV2JobRunsJobRunIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .jobRuns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2JobRunsJobRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobRunsJobRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2JobRunsJobRunIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2JobRunsJobRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobRunsJobRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2JobRunsJobRunIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2JobRunsJobRunIDMutationKey() {
  return ['api', '/api/v2/jobRuns/{jobRunID}', 'PUT'] as const
}

export function getPutApiV2JobRunsJobRunIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.jobRuns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2JobRunsJobRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobRuns(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2JobRunsJobRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2JobRunsJobRunIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2JobRunsJobRunIDMutationKey() {
  return ['api', '/api/v2/jobRuns/{jobRunID}', 'DELETE'] as const
}

export function getDeleteApiV2JobRunsJobRunIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.jobRuns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2JobRunsJobRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobRuns(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2JobRunsJobRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.jobRuns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2JobRunsJobRunIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2JobsQueryKey(options?: Parameters<typeof client.api.v2.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobs', keyArgs] as const
}

export function getApiV2JobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2JobsQueryKey>
  >({
    queryKey: getApiV2JobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2JobsMutationKey() {
  return ['api', '/api/v2/jobs', 'POST'] as const
}

export function getPostApiV2JobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.jobs.post>[0]
      options?: Parameters<typeof client.api.v2.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2JobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.jobs.post>[0]
          options?: Parameters<typeof client.api.v2.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2JobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2JobsJobIDQueryKey(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobs/{jobID}', params, keyArgs] as const
}

export function getApiV2JobsJobIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2JobsJobIDQueryKey>
  >({
    queryKey: getApiV2JobsJobIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2JobsJobID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobsJobIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2JobsJobIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2JobsJobID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2JobsJobIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2JobsJobIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2JobsJobIDMutationKey() {
  return ['api', '/api/v2/jobs/{jobID}', 'PUT'] as const
}

export function getPutApiV2JobsJobIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2JobsJobIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2JobsJobID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2JobsJobIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2JobsJobIDMutationKey() {
  return ['api', '/api/v2/jobs/{jobID}', 'DELETE'] as const
}

export function getDeleteApiV2JobsJobIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2JobsJobIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2JobsJobID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2JobsJobIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2StepsQueryKey(options?: Parameters<typeof client.api.v2.steps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/steps', keyArgs] as const
}

export function getApiV2StepsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.steps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StepsQueryKey>
  >({
    queryKey: getApiV2StepsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.steps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Steps<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.steps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2StepsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Steps<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StepsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.steps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2StepsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2StepsMutationKey() {
  return ['api', '/api/v2/steps', 'POST'] as const
}

export function getPostApiV2StepsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.steps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.steps.post>[0]
      options?: Parameters<typeof client.api.v2.steps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2StepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.steps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Steps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.steps.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.steps.post>[0]
          options?: Parameters<typeof client.api.v2.steps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2StepsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2StepsStepIDQueryKey(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/steps/{stepID}', params, keyArgs] as const
}

export function getApiV2StepsStepIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2StepsStepIDQueryKey>
  >({
    queryKey: getApiV2StepsStepIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .steps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2StepsStepID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StepsStepIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2StepsStepIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2StepsStepID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2StepsStepIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2StepsStepIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV2StepsStepIDMutationKey() {
  return ['api', '/api/v2/steps/{stepID}', 'PUT'] as const
}

export function getPutApiV2StepsStepIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.steps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2StepsStepIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.steps(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2StepsStepID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.steps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV2StepsStepIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
