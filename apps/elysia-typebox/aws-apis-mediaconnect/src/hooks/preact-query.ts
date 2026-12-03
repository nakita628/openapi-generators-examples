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

export function getTagsKey() {
  return ['tags'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1BridgesBridgeArnOutputsMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/outputs', 'POST'] as const
}

export function getPostV1BridgesBridgeArnOutputsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bridges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BridgesBridgeArnOutputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).outputs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BridgesBridgeArnOutputs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bridges>['outputs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BridgesBridgeArnOutputsMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1BridgesBridgeArnSourcesMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/sources', 'POST'] as const
}

export function getPostV1BridgesBridgeArnSourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['sources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bridges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['sources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BridgesBridgeArnSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BridgesBridgeArnSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['sources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['sources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bridges>['sources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BridgesBridgeArnSourcesMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1FlowsFlowArnMediaStreamsMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/mediaStreams', 'POST'] as const
}

export function getPostV1FlowsFlowArnMediaStreamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsFlowArnMediaStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).mediaStreams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowsFlowArnMediaStreams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FlowsFlowArnMediaStreamsMutationOptions<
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

export function getPostV1FlowsFlowArnOutputsMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/outputs', 'POST'] as const
}

export function getPostV1FlowsFlowArnOutputsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['outputs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['outputs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsFlowArnOutputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).outputs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowsFlowArnOutputs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['outputs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['outputs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows>['outputs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FlowsFlowArnOutputsMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1FlowsFlowArnSourceMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/source', 'POST'] as const
}

export function getPostV1FlowsFlowArnSourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['source']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsFlowArnSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).source.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowsFlowArnSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['source']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows>['source']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FlowsFlowArnSourceMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1FlowsFlowArnVpcInterfacesMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/vpcInterfaces', 'POST'] as const
}

export function getPostV1FlowsFlowArnVpcInterfacesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsFlowArnVpcInterfacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).vpcInterfaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowsFlowArnVpcInterfaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FlowsFlowArnVpcInterfacesMutationOptions<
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

export function getV1BridgesQueryKey(options?: Parameters<typeof client.v1.bridges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bridges', keyArgs] as const
}

export function getV1BridgesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bridges.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.bridges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BridgesQueryKey>
  >({
    queryKey: getV1BridgesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.bridges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Bridges<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bridges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BridgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bridges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BridgesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Bridges<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bridges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bridges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BridgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bridges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BridgesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BridgesMutationKey() {
  return ['v1', '/v1/bridges', 'POST'] as const
}

export function getPostV1BridgesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bridges.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bridges.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.bridges.post>[0]
      options?: Parameters<typeof client.v1.bridges.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BridgesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Bridges<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bridges.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bridges.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.bridges.post>[0]
          options?: Parameters<typeof client.v1.bridges.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BridgesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1FlowsQueryKey(options?: Parameters<typeof client.v1.flows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flows', keyArgs] as const
}

export function getV1FlowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.flows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1FlowsQueryKey>
  >({
    queryKey: getV1FlowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Flows<
  TData = Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1FlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Flows<
  TData = Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1FlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.flows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FlowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1FlowsMutationKey() {
  return ['v1', '/v1/flows', 'POST'] as const
}

export function getPostV1FlowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.flows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.flows.post>[0]
      options?: Parameters<typeof client.v1.flows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Flows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.flows.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.flows.post>[0]
          options?: Parameters<typeof client.v1.flows.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FlowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1GatewaysQueryKey(options?: Parameters<typeof client.v1.gateways.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/gateways', keyArgs] as const
}

export function getV1GatewaysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.gateways.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.gateways.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1GatewaysQueryKey>
  >({
    queryKey: getV1GatewaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.gateways.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Gateways<
  TData = Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.gateways.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1GatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.gateways.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1GatewaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Gateways<
  TData = Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.gateways.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.gateways.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1GatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.gateways.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1GatewaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1GatewaysMutationKey() {
  return ['v1', '/v1/gateways', 'POST'] as const
}

export function getPostV1GatewaysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.gateways.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.gateways.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.gateways.post>[0]
      options?: Parameters<typeof client.v1.gateways.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.gateways.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Gateways<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.gateways.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.gateways.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.gateways.post>[0]
          options?: Parameters<typeof client.v1.gateways.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1GatewaysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BridgesBridgeArnQueryKey(params: Parameters<typeof client.v1.bridges>[0]) {
  return ['v1', '/v1/bridges/{bridgeArn}', params] as const
}

export function getV1BridgesBridgeArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: Parameters<ReturnType<typeof client.v1.bridges>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BridgesBridgeArnQueryKey>
  >({
    queryKey: getV1BridgesBridgeArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .bridges(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BridgesBridgeArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BridgesBridgeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bridges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BridgesBridgeArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BridgesBridgeArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BridgesBridgeArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bridges>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BridgesBridgeArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1BridgesBridgeArnMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}', 'PUT'] as const
}

export function getPutV1BridgesBridgeArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bridges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bridges>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bridges>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BridgesBridgeArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BridgesBridgeArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.bridges>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bridges>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1BridgesBridgeArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BridgesBridgeArnMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}', 'DELETE'] as const
}

export function getDeleteV1BridgesBridgeArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bridges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BridgesBridgeArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BridgesBridgeArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bridges>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BridgesBridgeArnMutationOptions<TError, TOnMutateResult>(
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

export function getV1FlowsFlowArnQueryKey(params: Parameters<typeof client.v1.flows>[0]) {
  return ['v1', '/v1/flows/{flowArn}', params] as const
}

export function getV1FlowsFlowArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FlowsFlowArnQueryKey>
  >({
    queryKey: getV1FlowsFlowArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .flows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FlowsFlowArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FlowsFlowArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FlowsFlowArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FlowsFlowArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FlowsFlowArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FlowsFlowArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1FlowsFlowArnMutationKey() {
  return ['v1', '/v1/flows/{flowArn}', 'PUT'] as const
}

export function getPutV1FlowsFlowArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.flows>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1FlowsFlowArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1FlowsFlowArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.flows>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1FlowsFlowArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1FlowsFlowArnMutationKey() {
  return ['v1', '/v1/flows/{flowArn}', 'DELETE'] as const
}

export function getDeleteV1FlowsFlowArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FlowsFlowArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FlowsFlowArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1FlowsFlowArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1GatewaysGatewayArnQueryKey(params: Parameters<typeof client.v1.gateways>[0]) {
  return ['v1', '/v1/gateways/{gatewayArn}', params] as const
}

export function getV1GatewaysGatewayArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gateways>[0],
  options?: Parameters<ReturnType<typeof client.v1.gateways>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1GatewaysGatewayArnQueryKey>
  >({
    queryKey: getV1GatewaysGatewayArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .gateways(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1GatewaysGatewayArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gateways>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GatewaysGatewayArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.gateways>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1GatewaysGatewayArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1GatewaysGatewayArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gateways>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GatewaysGatewayArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.gateways>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1GatewaysGatewayArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1GatewaysGatewayArnMutationKey() {
  return ['v1', '/v1/gateways/{gatewayArn}', 'DELETE'] as const
}

export function getDeleteV1GatewaysGatewayArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.gateways>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1GatewaysGatewayArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.gateways(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1GatewaysGatewayArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.gateways>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.gateways>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.gateways>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1GatewaysGatewayArnMutationOptions<TError, TOnMutateResult>(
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

export function getV1GatewayInstancesGatewayInstanceArnQueryKey(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
) {
  return ['v1', '/v1/gateway-instances/{gatewayInstanceArn}', params] as const
}

export function getV1GatewayInstancesGatewayInstanceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1GatewayInstancesGatewayInstanceArnQueryKey>
  >({
    queryKey: getV1GatewayInstancesGatewayInstanceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['gateway-instances'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1GatewayInstancesGatewayInstanceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GatewayInstancesGatewayInstanceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1GatewayInstancesGatewayInstanceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1GatewayInstancesGatewayInstanceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GatewayInstancesGatewayInstanceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1GatewayInstancesGatewayInstanceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1GatewayInstancesGatewayInstanceArnMutationKey() {
  return ['v1', '/v1/gateway-instances/{gatewayInstanceArn}', 'PUT'] as const
}

export function getPutV1GatewayInstancesGatewayInstanceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['gateway-instances']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1GatewayInstancesGatewayInstanceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['gateway-instances'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1GatewayInstancesGatewayInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1GatewayInstancesGatewayInstanceArnMutationOptions<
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

export function getDeleteV1GatewayInstancesGatewayInstanceArnMutationKey() {
  return ['v1', '/v1/gateway-instances/{gatewayInstanceArn}', 'DELETE'] as const
}

export function getDeleteV1GatewayInstancesGatewayInstanceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['gateway-instances']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1GatewayInstancesGatewayInstanceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['gateway-instances'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1GatewayInstancesGatewayInstanceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['gateway-instances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['gateway-instances']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1GatewayInstancesGatewayInstanceArnMutationOptions<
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

export function getV1OfferingsOfferingArnQueryKey(
  params: Parameters<typeof client.v1.offerings>[0],
) {
  return ['v1', '/v1/offerings/{offeringArn}', params] as const
}

export function getV1OfferingsOfferingArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.offerings>[0],
  options?: Parameters<ReturnType<typeof client.v1.offerings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OfferingsOfferingArnQueryKey>
  >({
    queryKey: getV1OfferingsOfferingArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .offerings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1OfferingsOfferingArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OfferingsOfferingArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.offerings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1OfferingsOfferingArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1OfferingsOfferingArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OfferingsOfferingArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.offerings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1OfferingsOfferingArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1OfferingsOfferingArnMutationKey() {
  return ['v1', '/v1/offerings/{offeringArn}', 'POST'] as const
}

export function getPostV1OfferingsOfferingArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.offerings>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.offerings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OfferingsOfferingArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.offerings(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OfferingsOfferingArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.offerings>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.offerings>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.offerings>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OfferingsOfferingArnMutationOptions<TError, TOnMutateResult>(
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

export function getV1ReservationsReservationArnQueryKey(
  params: Parameters<typeof client.v1.reservations>[0],
) {
  return ['v1', '/v1/reservations/{reservationArn}', params] as const
}

export function getV1ReservationsReservationArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReservationsReservationArnQueryKey>
  >({
    queryKey: getV1ReservationsReservationArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .reservations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ReservationsReservationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReservationsReservationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ReservationsReservationArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ReservationsReservationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReservationsReservationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ReservationsReservationArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1FlowsFlowArnEntitlementsMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/entitlements', 'POST'] as const
}

export function getPostV1FlowsFlowArnEntitlementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsFlowArnEntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).entitlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowsFlowArnEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows>['entitlements']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FlowsFlowArnEntitlementsMutationOptions<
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

export function getV1EntitlementsQueryKey(
  options?: Parameters<typeof client.v1.entitlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/entitlements', keyArgs] as const
}

export function getV1EntitlementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entitlements.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.entitlements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EntitlementsQueryKey>
  >({
    queryKey: getV1EntitlementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.entitlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Entitlements<
  TData = Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entitlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1EntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.entitlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1EntitlementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Entitlements<
  TData = Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entitlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.entitlements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1EntitlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.entitlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1EntitlementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1GatewayInstancesQueryKey(
  options?: Parameters<(typeof client.v1)['gateway-instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/gateway-instances', keyArgs] as const
}

export function getV1GatewayInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['gateway-instances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1GatewayInstancesQueryKey>
  >({
    queryKey: getV1GatewayInstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['gateway-instances'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1GatewayInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GatewayInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['gateway-instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1GatewayInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1GatewayInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['gateway-instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GatewayInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['gateway-instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1GatewayInstancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1OfferingsQueryKey(options?: Parameters<typeof client.v1.offerings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/offerings', keyArgs] as const
}

export function getV1OfferingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.offerings.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.offerings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OfferingsQueryKey>
  >({
    queryKey: getV1OfferingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.offerings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Offerings<
  TData = Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.offerings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.offerings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1OfferingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Offerings<
  TData = Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.offerings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.offerings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.offerings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1OfferingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ReservationsQueryKey(
  options?: Parameters<typeof client.v1.reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reservations', keyArgs] as const
}

export function getV1ReservationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reservations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.reservations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ReservationsQueryKey>
  >({
    queryKey: getV1ReservationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.reservations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Reservations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reservations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ReservationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Reservations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reservations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.reservations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.reservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ReservationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1BridgesBridgeArnOutputsOutputNameMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/outputs/{outputName}', 'PUT'] as const
}

export function getPutV1BridgesBridgeArnOutputsOutputNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['outputs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BridgesBridgeArnOutputsOutputNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).outputs(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BridgesBridgeArnOutputsOutputName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['outputs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['put']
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
  const mutationDefaults = getPutV1BridgesBridgeArnOutputsOutputNameMutationOptions<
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

export function getDeleteV1BridgesBridgeArnOutputsOutputNameMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/outputs/{outputName}', 'DELETE'] as const
}

export function getDeleteV1BridgesBridgeArnOutputsOutputNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['outputs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BridgesBridgeArnOutputsOutputNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).outputs(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BridgesBridgeArnOutputsOutputName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['outputs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.bridges>['outputs']>['delete']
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
  const mutationDefaults = getDeleteV1BridgesBridgeArnOutputsOutputNameMutationOptions<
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

export function getPutV1BridgesBridgeArnSourcesSourceNameMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/sources/{sourceName}', 'PUT'] as const
}

export function getPutV1BridgesBridgeArnSourcesSourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BridgesBridgeArnSourcesSourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).sources(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BridgesBridgeArnSourcesSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['put']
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
  const mutationDefaults = getPutV1BridgesBridgeArnSourcesSourceNameMutationOptions<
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

export function getDeleteV1BridgesBridgeArnSourcesSourceNameMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/sources/{sourceName}', 'DELETE'] as const
}

export function getDeleteV1BridgesBridgeArnSourcesSourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['sources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BridgesBridgeArnSourcesSourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).sources(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BridgesBridgeArnSourcesSourceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  params2: Parameters<ReturnType<typeof client.v1.bridges>['sources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.bridges>['sources']>['delete']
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
  const mutationDefaults = getDeleteV1BridgesBridgeArnSourcesSourceNameMutationOptions<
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

export function getPutV1FlowsFlowArnMediaStreamsMediaStreamNameMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/mediaStreams/{mediaStreamName}', 'PUT'] as const
}

export function getPutV1FlowsFlowArnMediaStreamsMediaStreamNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1FlowsFlowArnMediaStreamsMediaStreamNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).mediaStreams(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1FlowsFlowArnMediaStreamsMediaStreamName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['put']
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
  const mutationDefaults = getPutV1FlowsFlowArnMediaStreamsMediaStreamNameMutationOptions<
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

export function getDeleteV1FlowsFlowArnMediaStreamsMediaStreamNameMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/mediaStreams/{mediaStreamName}', 'DELETE'] as const
}

export function getDeleteV1FlowsFlowArnMediaStreamsMediaStreamNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FlowsFlowArnMediaStreamsMediaStreamNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .flows(params)
        .mediaStreams(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FlowsFlowArnMediaStreamsMediaStreamName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['mediaStreams']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['mediaStreams']>['delete']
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
  const mutationDefaults = getDeleteV1FlowsFlowArnMediaStreamsMediaStreamNameMutationOptions<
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

export function getPutV1FlowsFlowArnOutputsOutputArnMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/outputs/{outputArn}', 'PUT'] as const
}

export function getPutV1FlowsFlowArnOutputsOutputArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['outputs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1FlowsFlowArnOutputsOutputArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).outputs(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1FlowsFlowArnOutputsOutputArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['outputs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1FlowsFlowArnOutputsOutputArnMutationOptions<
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

export function getDeleteV1FlowsFlowArnOutputsOutputArnMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/outputs/{outputArn}', 'DELETE'] as const
}

export function getDeleteV1FlowsFlowArnOutputsOutputArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['outputs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FlowsFlowArnOutputsOutputArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).outputs(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FlowsFlowArnOutputsOutputArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['outputs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['outputs']>['delete']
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
  const mutationDefaults = getDeleteV1FlowsFlowArnOutputsOutputArnMutationOptions<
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

export function getPutV1FlowsFlowArnSourceSourceArnMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/source/{sourceArn}', 'PUT'] as const
}

export function getPutV1FlowsFlowArnSourceSourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['source']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1FlowsFlowArnSourceSourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).source(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1FlowsFlowArnSourceSourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['source']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1FlowsFlowArnSourceSourceArnMutationOptions<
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

export function getDeleteV1FlowsFlowArnSourceSourceArnMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/source/{sourceArn}', 'DELETE'] as const
}

export function getDeleteV1FlowsFlowArnSourceSourceArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['source']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FlowsFlowArnSourceSourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).source(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FlowsFlowArnSourceSourceArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['source']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['source']>['delete']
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
  const mutationDefaults = getDeleteV1FlowsFlowArnSourceSourceArnMutationOptions<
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

export function getDeleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/vpcInterfaces/{vpcInterfaceName}', 'DELETE'] as const
}

export function getDeleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .flows(params)
        .vpcInterfaces(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FlowsFlowArnVpcInterfacesVpcInterfaceName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['vpcInterfaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['vpcInterfaces']>['delete']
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
  const mutationDefaults = getDeleteV1FlowsFlowArnVpcInterfacesVpcInterfaceNameMutationOptions<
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

export function getPutV1FlowsFlowArnEntitlementsEntitlementArnMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/entitlements/{entitlementArn}', 'PUT'] as const
}

export function getPutV1FlowsFlowArnEntitlementsEntitlementArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['entitlements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1FlowsFlowArnEntitlementsEntitlementArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows(params).entitlements(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1FlowsFlowArnEntitlementsEntitlementArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['entitlements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['put']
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
  const mutationDefaults = getPutV1FlowsFlowArnEntitlementsEntitlementArnMutationOptions<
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

export function getDeleteV1FlowsFlowArnEntitlementsEntitlementArnMutationKey() {
  return ['v1', '/v1/flows/{flowArn}/entitlements/{entitlementArn}', 'DELETE'] as const
}

export function getDeleteV1FlowsFlowArnEntitlementsEntitlementArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['entitlements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FlowsFlowArnEntitlementsEntitlementArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .flows(params)
        .entitlements(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FlowsFlowArnEntitlementsEntitlementArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows>[0],
  params2: Parameters<ReturnType<typeof client.v1.flows>['entitlements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.flows>['entitlements']>['delete']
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
  const mutationDefaults = getDeleteV1FlowsFlowArnEntitlementsEntitlementArnMutationOptions<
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

export function getPostV1FlowsStartFlowArnMutationKey() {
  return ['v1', '/v1/flows/start/{flowArn}', 'POST'] as const
}

export function getPostV1FlowsStartFlowArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows.start>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows.start>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows.start>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsStartFlowArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows.start(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowsStartFlowArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows.start>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows.start>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows.start>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows.start>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FlowsStartFlowArnMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1FlowsStopFlowArnMutationKey() {
  return ['v1', '/v1/flows/stop/{flowArn}', 'POST'] as const
}

export function getPostV1FlowsStopFlowArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows.stop>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.flows.stop>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.flows.stop>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FlowsStopFlowArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.flows.stop(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FlowsStopFlowArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows.stop>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.flows.stop>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.flows.stop>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.flows.stop>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FlowsStopFlowArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1BridgesBridgeArnStateMutationKey() {
  return ['v1', '/v1/bridges/{bridgeArn}/state', 'PUT'] as const
}

export function getPutV1BridgesBridgeArnStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bridges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['state']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BridgesBridgeArnStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bridges(params).state.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1BridgesBridgeArnState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['state']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bridges>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bridges>['state']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bridges>['state']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1BridgesBridgeArnStateMutationOptions<TError, TOnMutateResult>(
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
