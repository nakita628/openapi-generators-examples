import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV20190125Key() {
  return ['v20190125'] as const
}

export function getGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesKey(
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

export function useGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v20190125.meshes>['virtualGateway']
      >['gatewayRoutes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesKey(
            params,
            params2,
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
              ReturnType<typeof client.v20190125.meshes>['virtualGateway']
            >['gatewayRoutes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateway(params2)
          .gatewayRoutes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutes<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v20190125.meshes>['virtualGateway']
      >['gatewayRoutes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesKey(
            params,
            params2,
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
              ReturnType<typeof client.v20190125.meshes>['virtualGateway']
            >['gatewayRoutes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateway(params2)
          .gatewayRoutes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateway(params2)
          .gatewayRoutes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesKey(
  options?: Parameters<typeof client.v20190125.meshes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes', keyArgs] as const
}

export function useGetV20190125Meshes<
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v20190125.meshes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125.meshes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125Meshes<
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v20190125.meshes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v20190125.meshes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125.meshes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesKey() {
  return ['v20190125', '/v20190125/meshes', 'PUT'] as const
}

export function usePutV20190125Meshes<
  TError = Exclude<Awaited<ReturnType<typeof client.v20190125.meshes.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v20190125.meshes.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v20190125.meshes.put>[0]
      options?: Parameters<typeof client.v20190125.meshes.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v20190125.meshes.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v20190125.meshes.put>[0]
        options?: Parameters<typeof client.v20190125.meshes.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v20190125.meshes.put>[0]
            options?: Parameters<typeof client.v20190125.meshes.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125.meshes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesKey(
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

export function useGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouter(params2)
          .routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouter(params2)
          .routes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']['put']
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
                ReturnType<typeof client.v20190125.meshes>['virtualRouter']
              >['routes']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v20190125.meshes>['virtualRouter']
              >['routes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouter(params2)
          .routes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualGatewaysKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualGateways', params, keyArgs] as const
}

export function useGetV20190125MeshesMeshNameVirtualGateways<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualGatewaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualGateways<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualGatewaysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualGatewaysKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualGateways', 'PUT'] as const
}

export function usePutV20190125MeshesMeshNameVirtualGateways<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualGatewaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']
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
              ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualGateways']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateways.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualNodesKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualNodes', params, keyArgs] as const
}

export function useGetV20190125MeshesMeshNameVirtualNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualNodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualNodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualNodesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualNodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualNodesKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualNodes', 'PUT'] as const
}

export function usePutV20190125MeshesMeshNameVirtualNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualNodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualNodes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualNodes.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualRoutersKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualRouters', params, keyArgs] as const
}

export function useGetV20190125MeshesMeshNameVirtualRouters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualRoutersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualRouters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualRoutersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualRoutersKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualRouters', 'PUT'] as const
}

export function usePutV20190125MeshesMeshNameVirtualRouters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualRoutersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualRouters']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouters.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualServicesKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualServices', params, keyArgs] as const
}

export function useGetV20190125MeshesMeshNameVirtualServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualServicesKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}/virtualServices', 'PUT'] as const
}

export function usePutV20190125MeshesMeshNameVirtualServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']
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
              ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v20190125.meshes>['virtualServices']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualServices.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameKey(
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

export function useGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameKey(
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
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateway(params2)
          .gatewayRoutes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameKey(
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
                ReturnType<typeof client.v20190125.meshes>['virtualGateway']
              >['gatewayRoutes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateway(params2)
          .gatewayRoutes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes/{gatewayRouteName}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateway(params2)
          .gatewayRoutes(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateway/{virtualGatewayName}/gatewayRoutes/{gatewayRouteName}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateway']>['gatewayRoutes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV20190125MeshesMeshNameVirtualGatewayVirtualGatewayNameGatewayRoutesGatewayRouteNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateway(params2)
          .gatewayRoutes(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameKey(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/meshes/{meshName}', params, keyArgs] as const
}

export function useGetV20190125MeshesMeshName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125.meshes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v20190125.meshes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125.meshes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}', 'PUT'] as const
}

export function usePutV20190125MeshesMeshName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v20190125.meshes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125.meshes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20190125MeshesMeshNameKey() {
  return ['v20190125', '/v20190125/meshes/{meshName}', 'DELETE'] as const
}

export function useDeleteV20190125MeshesMeshName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20190125MeshesMeshNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v20190125.meshes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v20190125.meshes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125.meshes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameKey(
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

export function useGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameKey(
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouter(params2)
          .routes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteName<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameKey(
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouter(params2)
          .routes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes/{routeName}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouter(params2)
          .routes(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouter/{virtualRouterName}/routes/{routeName}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV20190125MeshesMeshNameVirtualRouterVirtualRouterNameRoutesRouteNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouter']>['routes']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouter(params2)
          .routes(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameKey(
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

export function useGetV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateways(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateways(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    'PUT',
  ] as const
}

export function usePutV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateways(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualGateways/{virtualGatewayName}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20190125MeshesMeshNameVirtualGatewaysVirtualGatewayNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualGateways']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualGateways(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualNodesVirtualNodeNameKey(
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

export function useGetV20190125MeshesMeshNameVirtualNodesVirtualNodeName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualNodesVirtualNodeNameKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualNodes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualNodesVirtualNodeName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualNodesVirtualNodeNameKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualNodes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualNodesVirtualNodeNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    'PUT',
  ] as const
}

export function usePutV20190125MeshesMeshNameVirtualNodesVirtualNodeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualNodesVirtualNodeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualNodes(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualNodes/{virtualNodeName}',
    'DELETE',
  ] as const
}

export function useDeleteV20190125MeshesMeshNameVirtualNodesVirtualNodeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20190125MeshesMeshNameVirtualNodesVirtualNodeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualNodes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualNodes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameKey(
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

export function useGetV20190125MeshesMeshNameVirtualRoutersVirtualRouterName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualRoutersVirtualRouterName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouters(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    'PUT',
  ] as const
}

export function usePutV20190125MeshesMeshNameVirtualRoutersVirtualRouterName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouters(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualRouters/{virtualRouterName}',
    'DELETE',
  ] as const
}

export function useDeleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20190125MeshesMeshNameVirtualRoutersVirtualRouterNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualRouters']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualRouters(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125MeshesMeshNameVirtualServicesVirtualServiceNameKey(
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

export function useGetV20190125MeshesMeshNameVirtualServicesVirtualServiceName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualServicesVirtualServiceNameKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualServices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125MeshesMeshNameVirtualServicesVirtualServiceName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125MeshesMeshNameVirtualServicesVirtualServiceNameKey(
            params,
            params2,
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
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualServices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125MeshesMeshNameVirtualServicesVirtualServiceNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    'PUT',
  ] as const
}

export function usePutV20190125MeshesMeshNameVirtualServicesVirtualServiceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125MeshesMeshNameVirtualServicesVirtualServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualServices(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameKey() {
  return [
    'v20190125',
    '/v20190125/meshes/{meshName}/virtualServices/{virtualServiceName}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v20190125.meshes>[0],
  params2: Parameters<ReturnType<typeof client.v20190125.meshes>['virtualServices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV20190125MeshesMeshNameVirtualServicesVirtualServiceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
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
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v20190125.meshes>['virtualServices']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125
          .meshes(params)
          .virtualServices(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV20190125TagsResourceArnKey(
  options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20190125', '/v20190125/tags#resourceArn', keyArgs] as const
}

export function useGetV20190125TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125TagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125['tags#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV20190125TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v20190125)['tags#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV20190125TagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v20190125)['tags#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v20190125['tags#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV20190125TagResourceArnKey() {
  return ['v20190125', '/v20190125/tag#resourceArn', 'PUT'] as const
}

export function usePutV20190125TagResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['tag#resourceArn']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20190125)['tag#resourceArn']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[0]
      options: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125TagResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v20190125)['tag#resourceArn']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[0]
        options: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[0]
            options: Parameters<(typeof client.v20190125)['tag#resourceArn']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125['tag#resourceArn'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV20190125UntagResourceArnKey() {
  return ['v20190125', '/v20190125/untag#resourceArn', 'PUT'] as const
}

export function usePutV20190125UntagResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20190125)['untag#resourceArn']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v20190125)['untag#resourceArn']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[0]
      options: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV20190125UntagResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v20190125)['untag#resourceArn']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[0]
        options: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[0]
            options: Parameters<(typeof client.v20190125)['untag#resourceArn']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v20190125['untag#resourceArn'].put(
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
