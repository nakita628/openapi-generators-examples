import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTagsKey() {
  return ['tags'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1BridgesBridgeArnOutputsKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/outputs', 'POST'] as const
}

export function usePostV1BridgesBridgeArnOutputs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BridgesBridgeArnOutputsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bridges(params).outputs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BridgesBridgeArnSourcesKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/sources', 'POST'] as const
}

export function usePostV1BridgesBridgeArnSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['sources']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['sources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BridgesBridgeArnSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['sources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bridges(params).sources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FlowsFlowArnMediaStreamsKey() {
  return ['v1', '/v1/flows/{flowArn}/mediaStreams', 'POST'] as const
}

export function usePostV1FlowsFlowArnMediaStreams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsFlowArnMediaStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .mediaStreams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FlowsFlowArnOutputsKey() {
  return ['v1', '/v1/flows/{flowArn}/outputs', 'POST'] as const
}

export function usePostV1FlowsFlowArnOutputs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['outputs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['outputs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsFlowArnOutputsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['outputs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows(params).outputs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FlowsFlowArnSourceKey() {
  return ['v1', '/v1/flows/{flowArn}/source', 'POST'] as const
}

export function usePostV1FlowsFlowArnSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['source']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['source']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsFlowArnSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['source']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows(params).source.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FlowsFlowArnVpcInterfacesKey() {
  return ['v1', '/v1/flows/{flowArn}/vpcInterfaces', 'POST'] as const
}

export function usePostV1FlowsFlowArnVpcInterfaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsFlowArnVpcInterfacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .vpcInterfaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BridgesKey(options?: Parameters<typeof client.v1.bridges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bridges', keyArgs] as const
}

export function useGetV1Bridges<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bridges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.bridges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BridgesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bridges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Bridges<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bridges.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.bridges.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BridgesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bridges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BridgesKey() {
  return ['v1', '/v1/bridges', 'POST'] as const
}

export function usePostV1Bridges<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bridges.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.bridges.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.bridges.post>[0]
      options?: Parameters<typeof client.v1.bridges.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BridgesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.bridges.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.bridges.post>[0]
        options?: Parameters<typeof client.v1.bridges.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.bridges.post>[0]
            options?: Parameters<typeof client.v1.bridges.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bridges.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FlowsKey(options?: Parameters<typeof client.v1.flows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flows', keyArgs] as const
}

export function useGetV1Flows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Flows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FlowsKey() {
  return ['v1', '/v1/flows', 'POST'] as const
}

export function usePostV1Flows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.flows.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.flows.post>[0]
      options?: Parameters<typeof client.v1.flows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.flows.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.flows.post>[0]
        options?: Parameters<typeof client.v1.flows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.flows.post>[0]
            options?: Parameters<typeof client.v1.flows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1GatewaysKey(options?: Parameters<typeof client.v1.gateways.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/gateways', keyArgs] as const
}

export function useGetV1Gateways<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.gateways.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.gateways.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GatewaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.gateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Gateways<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.gateways.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.gateways.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GatewaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.gateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1GatewaysKey() {
  return ['v1', '/v1/gateways', 'POST'] as const
}

export function usePostV1Gateways<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.gateways.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.gateways.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.gateways.post>[0]
      options?: Parameters<typeof client.v1.gateways.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GatewaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.gateways.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.gateways.post>[0]
        options?: Parameters<typeof client.v1.gateways.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.gateways.post>[0]
            options?: Parameters<typeof client.v1.gateways.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.gateways.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BridgesBridgeArnKey(params: Parameters<typeof client.v1.bridges>[0]) {
  return ['v1', '/v1/bridges/{bridgeArn}', params] as const
}

export function useGetV1BridgesBridgeArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bridges>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BridgesBridgeArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bridges(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BridgesBridgeArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bridges>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BridgesBridgeArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bridges(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1BridgesBridgeArnKey() {
  return ['v1', '/v1/bridges/{bridgeArn}', 'PUT'] as const
}

export function usePutV1BridgesBridgeArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bridges>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BridgesBridgeArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bridges>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.bridges>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bridges>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bridges(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BridgesBridgeArnKey() {
  return ['v1', '/v1/bridges/{bridgeArn}', 'DELETE'] as const
}

export function useDeleteV1BridgesBridgeArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BridgesBridgeArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bridges(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FlowsFlowArnKey(params: Parameters<typeof client.v1.flows>[0]) {
  return ['v1', '/v1/flows/{flowArn}', params] as const
}

export function useGetV1FlowsFlowArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsFlowArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FlowsFlowArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsFlowArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1FlowsFlowArnKey() {
  return ['v1', '/v1/flows/{flowArn}', 'PUT'] as const
}

export function usePutV1FlowsFlowArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1FlowsFlowArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.flows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FlowsFlowArnKey() {
  return ['v1', '/v1/flows/{flowArn}', 'DELETE'] as const
}

export function useDeleteV1FlowsFlowArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FlowsFlowArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1GatewaysGatewayArnKey(params: Parameters<typeof client.v1.gateways>[0]) {
  return ['v1', '/v1/gateways/{gatewayArn}', params] as const
}

export function useGetV1GatewaysGatewayArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gateways>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.gateways>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GatewaysGatewayArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.gateways(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GatewaysGatewayArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gateways>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.gateways>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GatewaysGatewayArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.gateways(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1GatewaysGatewayArnKey() {
  return ['v1', '/v1/gateways/{gatewayArn}', 'DELETE'] as const
}

export function useDeleteV1GatewaysGatewayArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gateways>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1GatewaysGatewayArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.gateways(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1GatewayInstancesGatewayInstanceArnKey(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
) {
  return ['v1', '/v1/gateway-instances/{gatewayInstanceArn}', params] as const
}

export function useGetV1GatewayInstancesGatewayInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GatewayInstancesGatewayInstanceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['gateway-instances'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GatewayInstancesGatewayInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GatewayInstancesGatewayInstanceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['gateway-instances'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1GatewayInstancesGatewayInstanceArnKey() {
  return ['v1', '/v1/gateway-instances/{gatewayInstanceArn}', 'PUT'] as const
}

export function usePutV1GatewayInstancesGatewayInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1GatewayInstancesGatewayInstanceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['gateway-instances'](params).put(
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

export function getDeleteV1GatewayInstancesGatewayInstanceArnKey() {
  return ['v1', '/v1/gateway-instances/{gatewayInstanceArn}', 'DELETE'] as const
}

export function useDeleteV1GatewayInstancesGatewayInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1GatewayInstancesGatewayInstanceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['gateway-instances'](params).delete(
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

export function getGetV1OfferingsOfferingArnKey(params: Parameters<typeof client.v1.offerings>[0]) {
  return ['v1', '/v1/offerings/{offeringArn}', params] as const
}

export function useGetV1OfferingsOfferingArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.offerings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OfferingsOfferingArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.offerings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OfferingsOfferingArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.offerings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OfferingsOfferingArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.offerings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OfferingsOfferingArnKey() {
  return ['v1', '/v1/offerings/{offeringArn}', 'POST'] as const
}

export function usePostV1OfferingsOfferingArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.offerings>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.offerings>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OfferingsOfferingArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.offerings>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.offerings>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.offerings>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.offerings>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.offerings(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ReservationsReservationArnKey(
  params: Parameters<typeof client.v1.reservations>[0],
) {
  return ['v1', '/v1/reservations/{reservationArn}', params] as const
}

export function useGetV1ReservationsReservationArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReservationsReservationArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reservations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ReservationsReservationArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReservationsReservationArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reservations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FlowsFlowArnEntitlementsKey() {
  return ['v1', '/v1/flows/{flowArn}/entitlements', 'POST'] as const
}

export function usePostV1FlowsFlowArnEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsFlowArnEntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .entitlements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EntitlementsKey(
  options?: Parameters<typeof client.v1.entitlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/entitlements', keyArgs] as const
}

export function useGetV1Entitlements<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entitlements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.entitlements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EntitlementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Entitlements<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entitlements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.entitlements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EntitlementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1GatewayInstancesKey(
  options?: Parameters<(typeof client.v1)['gateway-instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/gateway-instances', keyArgs] as const
}

export function useGetV1GatewayInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['gateway-instances']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GatewayInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['gateway-instances'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GatewayInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['gateway-instances']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GatewayInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['gateway-instances'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OfferingsKey(options?: Parameters<typeof client.v1.offerings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/offerings', keyArgs] as const
}

export function useGetV1Offerings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.offerings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.offerings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.offerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Offerings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.offerings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.offerings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.offerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ReservationsKey(
  options?: Parameters<typeof client.v1.reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reservations', keyArgs] as const
}

export function useGetV1Reservations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reservations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.reservations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reservations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Reservations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reservations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.reservations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ReservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.reservations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BridgesBridgeArnOutputsOutputNameKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/outputs/{outputName}', 'PUT'] as const
}

export function usePutV1BridgesBridgeArnOutputsOutputName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['outputs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BridgesBridgeArnOutputsOutputNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .bridges(params)
          .outputs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BridgesBridgeArnOutputsOutputNameKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/outputs/{outputName}', 'DELETE'] as const
}

export function useDeleteV1BridgesBridgeArnOutputsOutputName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['outputs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BridgesBridgeArnOutputsOutputNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .bridges(params)
          .outputs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BridgesBridgeArnSourcesSourceNameKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/sources/{sourceName}', 'PUT'] as const
}

export function usePutV1BridgesBridgeArnSourcesSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BridgesBridgeArnSourcesSourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .bridges(params)
          .sources(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BridgesBridgeArnSourcesSourceNameKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/sources/{sourceName}', 'DELETE'] as const
}

export function useDeleteV1BridgesBridgeArnSourcesSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BridgesBridgeArnSourcesSourceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .bridges(params)
          .sources(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1FlowsFlowArnMediaStreamsMediaStreamNameKey() {
  return ['v1', '/v1/flows/{flowArn}/mediaStreams/{mediaStreamName}', 'PUT'] as const
}

export function usePutV1FlowsFlowArnMediaStreamsMediaStreamName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1FlowsFlowArnMediaStreamsMediaStreamNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']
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
              ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .mediaStreams(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FlowsFlowArnMediaStreamsMediaStreamNameKey() {
  return ['v1', '/v1/flows/{flowArn}/mediaStreams/{mediaStreamName}', 'DELETE'] as const
}

export function useDeleteV1FlowsFlowArnMediaStreamsMediaStreamName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FlowsFlowArnMediaStreamsMediaStreamNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .mediaStreams(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1FlowsFlowArnOutputsOutputArnKey() {
  return ['v1', '/v1/flows/{flowArn}/outputs/{outputArn}', 'PUT'] as const
}

export function usePutV1FlowsFlowArnOutputsOutputArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['outputs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1FlowsFlowArnOutputsOutputArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .outputs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FlowsFlowArnOutputsOutputArnKey() {
  return ['v1', '/v1/flows/{flowArn}/outputs/{outputArn}', 'DELETE'] as const
}

export function useDeleteV1FlowsFlowArnOutputsOutputArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['outputs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FlowsFlowArnOutputsOutputArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .outputs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1FlowsFlowArnSourceSourceArnKey() {
  return ['v1', '/v1/flows/{flowArn}/source/{sourceArn}', 'PUT'] as const
}

export function usePutV1FlowsFlowArnSourceSourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['source']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1FlowsFlowArnSourceSourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .source(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FlowsFlowArnSourceSourceArnKey() {
  return ['v1', '/v1/flows/{flowArn}/source/{sourceArn}', 'DELETE'] as const
}

export function useDeleteV1FlowsFlowArnSourceSourceArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['source']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FlowsFlowArnSourceSourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .source(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameKey() {
  return ['v1', '/v1/flows/{flowArn}/vpcInterfaces/{vpcInterfaceName}', 'DELETE'] as const
}

export function useDeleteV1FlowsFlowArnVpcInterfacesVpcInterfaceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .vpcInterfaces(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1FlowsFlowArnEntitlementsEntitlementArnKey() {
  return ['v1', '/v1/flows/{flowArn}/entitlements/{entitlementArn}', 'PUT'] as const
}

export function usePutV1FlowsFlowArnEntitlementsEntitlementArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1FlowsFlowArnEntitlementsEntitlementArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']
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
              ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .entitlements(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FlowsFlowArnEntitlementsEntitlementArnKey() {
  return ['v1', '/v1/flows/{flowArn}/entitlements/{entitlementArn}', 'DELETE'] as const
}

export function useDeleteV1FlowsFlowArnEntitlementsEntitlementArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FlowsFlowArnEntitlementsEntitlementArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .flows(params)
          .entitlements(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FlowsStartFlowArnKey() {
  return ['v1', '/v1/flows/start/{flowArn}', 'POST'] as const
}

export function usePostV1FlowsStartFlowArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows.start>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows.start>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows.start>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsStartFlowArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows.start>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows.start(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FlowsStopFlowArnKey() {
  return ['v1', '/v1/flows/stop/{flowArn}', 'POST'] as const
}

export function usePostV1FlowsStopFlowArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows.stop>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows.stop>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows.stop>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsStopFlowArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows.stop>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows.stop(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1BridgesBridgeArnStateKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/state', 'PUT'] as const
}

export function usePutV1BridgesBridgeArnState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['state']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['state']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BridgesBridgeArnStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['state']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bridges(params).state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
