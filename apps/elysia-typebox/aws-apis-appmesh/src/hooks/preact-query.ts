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

export function getV20190125Key() {
  return ['v20190125'] as const
}

export function getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v20190125.meshes>['virtualGateway']
          >['gatewayRoutes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey
    >
  >({
    queryKey: getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateway(params2)
        .gatewayRoutes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v20190125.meshes>['virtualGateway']
      >['gatewayRoutes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v20190125.meshes>['virtualGateway']
      >['gatewayRoutes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes',
    'PUT',
  ] as const
}

export function getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v20190125.meshes>['virtualGateway']
          >['gatewayRoutes']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateway(params2)
        .gatewayRoutes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v20190125.meshes>['virtualGateway']
        >['gatewayRoutes']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v20190125.meshes>['virtualGateway']
            >['gatewayRoutes']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v20190125.meshes>['virtualGateway']
            >['gatewayRoutes']['put']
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
    getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesMutationOptions<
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

export function getV20190125MeshesQueryKey(
  options?: Parameters<typeof client.v20190125.meshes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes', keyArgs] as const
}

export function getV20190125MeshesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.get>>['error'], null>,
>(options?: Parameters<typeof client.v20190125.meshes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesQueryKey>
  >({
    queryKey: getV20190125MeshesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125.meshes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125Meshes<
  TData = Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v20190125.meshes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV20190125MeshesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV20190125Meshes<
  TData = Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v20190125.meshes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV20190125MeshesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV20190125MeshesMutationKey() {
  return ['v20190125', '/v20190125/meshes', 'PUT'] as const
}

export function getPutV20190125MeshesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v20190125.meshes.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v20190125.meshes.put>[0]
      options?: Parameters<typeof client.v20190125.meshes.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125.meshes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125Meshes<
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v20190125.meshes.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v20190125.meshes.put>[0]
          options?: Parameters<typeof client.v20190125.meshes.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV20190125MeshesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouter(params2)
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualRouter']
              >['routes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualRouter']
              >['routes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes',
    'PUT',
  ] as const
}

export function getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouter(params2)
        .routes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualRouter']
              >['routes']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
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
    getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesMutationOptions<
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

export function getV20190125MeshesMeshNameVirtualGatewaysQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualGateways', params, keyArgs] as const
}

export function getV20190125MeshesMeshNameVirtualGatewaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualGatewaysQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualGatewaysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualGateways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualGatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualGatewaysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualGateways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualGatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualGatewaysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualGatewaysMutationKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualGateways', 'PUT'] as const
}

export function getPutV20190125MeshesMeshNameVirtualGatewaysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20190125.meshes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateways.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualGateways<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']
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
  const mutationDefaults = getPutV20190125MeshesMeshNameVirtualGatewaysMutationOptions<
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

export function getV20190125MeshesMeshNameVirtualNodesQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualNodes', params, keyArgs] as const
}

export function getV20190125MeshesMeshNameVirtualNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualNodesQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualNodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualNodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualNodesMutationKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualNodes', 'PUT'] as const
}

export function getPutV20190125MeshesMeshNameVirtualNodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20190125.meshes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125.meshes(params).virtualNodes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV20190125MeshesMeshNameVirtualNodesMutationOptions<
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

export function getV20190125MeshesMeshNameVirtualRoutersQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualRouters', params, keyArgs] as const
}

export function getV20190125MeshesMeshNameVirtualRoutersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualRoutersQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualRoutersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualRouters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualRoutersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualRoutersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualRouters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualRoutersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualRoutersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualRoutersMutationKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualRouters', 'PUT'] as const
}

export function getPutV20190125MeshesMeshNameVirtualRoutersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20190125.meshes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualRoutersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouters.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualRouters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']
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
  const mutationDefaults = getPutV20190125MeshesMeshNameVirtualRoutersMutationOptions<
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

export function getV20190125MeshesMeshNameVirtualServicesQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualServices', params, keyArgs] as const
}

export function getV20190125MeshesMeshNameVirtualServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualServicesQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualServicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualServices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualServicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualServicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualServicesMutationKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualServices', 'PUT'] as const
}

export function getPutV20190125MeshesMeshNameVirtualServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20190125.meshes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualServices.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']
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
  const mutationDefaults = getPutV20190125MeshesMeshNameVirtualServicesMutationOptions<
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

export function getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes/{gatewayRouteName}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v20190125.meshes>['virtualGateway']
            >['gatewayRoutes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryKey
    >
  >({
    queryKey:
      getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateway(params2)
        .gatewayRoutes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v20190125.meshes>['virtualGateway']
                >['gatewayRoutes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v20190125.meshes>['virtualGateway']
                >['gatewayRoutes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes/{gatewayRouteName}',
    'PUT',
  ] as const
}

export function getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v20190125.meshes>['virtualGateway']
            >['gatewayRoutes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateway(params2)
        .gatewayRoutes(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v20190125.meshes>['virtualGateway']
                >['gatewayRoutes']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']
            >['put']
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
    getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes/{gatewayRouteName}',
    'DELETE',
  ] as const
}

export function getDeleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v20190125.meshes>['virtualGateway']
            >['gatewayRoutes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateway(params2)
        .gatewayRoutes(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v20190125.meshes>['virtualGateway']
                >['gatewayRoutes']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']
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
    getDeleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV20190125MeshesMeshNameQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}', params, keyArgs] as const
}

export function getV20190125MeshesMeshNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameMutationKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}', 'PUT'] as const
}

export function getPutV20190125MeshesMeshNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20190125.meshes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125.meshes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV20190125MeshesMeshNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV20190125MeshesMeshNameMutationKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}', 'DELETE'] as const
}

export function getDeleteV20190125MeshesMeshNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20190125.meshes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20190125MeshesMeshNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125.meshes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20190125MeshesMeshName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV20190125MeshesMeshNameMutationOptions<TError, TOnMutateResult>(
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

export function getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes/{routeName}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryKey
    >
  >({
    queryKey: getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouter(params2)
        .routes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes/{routeName}',
    'PUT',
  ] as const
}

export function getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouter(params2)
        .routes(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
            >['put']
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
    getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes/{routeName}',
    'DELETE',
  ] as const
}

export function getDeleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouter(params2)
        .routes(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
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
    getDeleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateways(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    'PUT',
  ] as const
}

export function getPutV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateways(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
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
    getPutV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameMutationOptions<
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

export function getDeleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    'DELETE',
  ] as const
}

export function getDeleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualGateways(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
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
    getDeleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameMutationOptions<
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

export function getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualNodes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualNodesVirtualNodeName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualNodesVirtualNodeName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualNodesVirtualNodeNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    'PUT',
  ] as const
}

export function getPutV20190125MeshesMeshNameVirtualNodesVirtualNodeNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualNodesVirtualNodeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualNodes(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualNodesVirtualNodeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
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
  const mutationDefaults = getPutV20190125MeshesMeshNameVirtualNodesVirtualNodeNameMutationOptions<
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

export function getDeleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    'DELETE',
  ] as const
}

export function getDeleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualNodes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20190125MeshesMeshNameVirtualNodesVirtualNodeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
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
    getDeleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameMutationOptions<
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

export function getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouters(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualRoutersVirtualRouterName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualRoutersVirtualRouterName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    'PUT',
  ] as const
}

export function getPutV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouters(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualRoutersVirtualRouterName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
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
    getPutV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameMutationOptions<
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

export function getDeleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    'DELETE',
  ] as const
}

export function getDeleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualRouters(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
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
    getDeleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameMutationOptions<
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

export function getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryKey>
  >({
    queryKey: getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualServices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125MeshesMeshNameVirtualServicesVirtualServiceName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20190125MeshesMeshNameVirtualServicesVirtualServiceName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20190125MeshesMeshNameVirtualServicesVirtualServiceNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    'PUT',
  ] as const
}

export function getPutV20190125MeshesMeshNameVirtualServicesVirtualServiceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125MeshesMeshNameVirtualServicesVirtualServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualServices(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125MeshesMeshNameVirtualServicesVirtualServiceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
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
    getPutV20190125MeshesMeshNameVirtualServicesVirtualServiceNameMutationOptions<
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

export function getDeleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameMutationKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    'DELETE',
  ] as const
}

export function getDeleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125
        .meshes(params)
        .virtualServices(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20190125MeshesMeshNameVirtualServicesVirtualServiceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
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
    getDeleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameMutationOptions<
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

export function getV20190125TagsResourceArnQueryKey(
  options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/tags#resourceArn', keyArgs] as const
}

export function getV20190125TagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20190125TagsResourceArnQueryKey>
  >({
    queryKey: getV20190125TagsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20190125['tags#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV20190125TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV20190125TagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV20190125TagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20190125TagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV20190125TagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV20190125TagResourceArnMutationKey() {
  return ['v20190125', '/v20190125/tag#resourceArn', 'PUT'] as const
}

export function getPutV20190125TagResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['tag#resourceArn']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20190125)['tag#resourceArn']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[0]
      options: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125TagResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125['tag#resourceArn'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125TagResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['tag#resourceArn']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20190125)['tag#resourceArn']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[0]
          options: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV20190125TagResourceArnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV20190125UntagResourceArnMutationKey() {
  return ['v20190125', '/v20190125/untag#resourceArn', 'PUT'] as const
}

export function getPutV20190125UntagResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['untag#resourceArn']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20190125)['untag#resourceArn']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[0]
      options: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20190125UntagResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20190125['untag#resourceArn'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20190125UntagResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['untag#resourceArn']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20190125)['untag#resourceArn']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[0]
          options: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV20190125UntagResourceArnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
