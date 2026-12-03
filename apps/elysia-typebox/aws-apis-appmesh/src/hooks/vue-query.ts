import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV20190125Key() {
  return ['v20190125'] as const
}

export function getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualGateway(toValue(params2))
        .gatewayRoutes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualGateway(toValue(params2))
          .gatewayRoutes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualGateway(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV20190125MeshesQueryOptions(
  options?: Parameters<typeof client.v20190125.meshes.get>[0],
) {
  return {
    queryKey: getV20190125MeshesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125.meshes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV20190125Meshes<
  TData = Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
          ReturnType<typeof getV20190125MeshesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v20190125.meshes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV20190125MeshesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125.meshes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v20190125.meshes.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v20190125.meshes.put>[0]
            options?: Parameters<typeof client.v20190125.meshes.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualRouter(toValue(params2))
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualRouter(toValue(params2))
          .routes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualRouter(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualRouter']
              >['routes']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualRouter']
              >['routes']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateways',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualGatewaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0],
) {
  return {
    queryKey: computed(() => getV20190125MeshesMeshNameVirtualGatewaysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualGateways.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameVirtualGatewaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualGatewaysQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualGateways.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>) {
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
        .meshes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualNodes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualNodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV20190125MeshesMeshNameVirtualNodesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualNodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameVirtualNodesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualNodesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualNodes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>) {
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
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualNodes.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouters',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualRoutersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0],
) {
  return {
    queryKey: computed(() => getV20190125MeshesMeshNameVirtualRoutersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualRouters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameVirtualRoutersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualRoutersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualRouters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>) {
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
        .meshes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualServices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0],
) {
  return {
    queryKey: computed(() => getV20190125MeshesMeshNameVirtualServicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualServices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameVirtualServicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualServicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualServices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>) {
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
        .meshes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualGateway(toValue(params2))
        .gatewayRoutes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualGateway(toValue(params2))
          .gatewayRoutes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >[0]
  >,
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
        .meshes(toValue(params))
        .virtualGateway(toValue(params2))
        .gatewayRoutes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >[0]
  >,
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
        .meshes(toValue(params))
        .virtualGateway(toValue(params2))
        .gatewayRoutes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}', toValue(params), keyArgs] as const
}

export function getV20190125MeshesMeshNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV20190125MeshesMeshNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV20190125MeshesMeshNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>) {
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
      const { data, error } = await client.v20190125.meshes(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>) {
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
      const { data, error } = await client.v20190125.meshes(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualRouter(toValue(params2))
        .routes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualRouter(toValue(params2))
          .routes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualRouter(toValue(params2))
        .routes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualRouter(toValue(params2))
        .routes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualGateways(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualGateways(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualGateways(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualGateways(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualNodes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualNodesVirtualNodeNameQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualNodes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualNodes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualNodes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualRouters(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualRouters(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualRouters(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualRouters(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125
        .meshes(toValue(params))
        .virtualServices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV20190125MeshesMeshNameVirtualServicesVirtualServiceNameQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125
          .meshes(toValue(params))
          .virtualServices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualServices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0]
  >,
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
        .meshes(toValue(params))
        .virtualServices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v20190125.meshes>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV20190125TagsResourceArnQueryOptions(
  options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0],
) {
  return {
    queryKey: getV20190125TagsResourceArnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v20190125['tags#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV20190125TagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV20190125TagsResourceArnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v20190125['tags#resourceArn'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
