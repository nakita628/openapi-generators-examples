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

export function getEthKey() {
  return ['eth'] as const
}

export function getEthV1BeaconGenesisQueryKey() {
  return ['eth', '/eth/v1/beacon/genesis'] as const
}

export function getEthV1BeaconGenesisQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.beacon.genesis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconGenesisQueryKey>
  >({
    queryKey: getEthV1BeaconGenesisQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.genesis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconGenesis<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconGenesisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.genesis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1BeaconGenesisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconGenesis<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconGenesisQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.genesis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1BeaconGenesisQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdRootQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/root', params] as const
}

export function getEthV1BeaconStatesStateIdRootQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdRootQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdRootQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .root.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdRoot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdRootQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdRootQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdRoot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdRootQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdRootQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdForkQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/fork', params] as const
}

export function getEthV1BeaconStatesStateIdForkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdForkQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdForkQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .fork.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdFork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdForkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdForkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdFork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdForkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdForkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/finality_checkpoints', params] as const
}

export function getEthV1BeaconStatesStateIdFinalityCheckpointsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .finality_checkpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdFinalityCheckpoints<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdFinalityCheckpointsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdFinalityCheckpoints<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdFinalityCheckpointsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdValidatorsQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/validators', params, keyArgs] as const
}

export function getEthV1BeaconStatesStateIdValidatorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdValidatorsQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdValidatorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .validators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdValidators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdValidatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdValidatorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdValidators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdValidatorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdValidatorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconStatesStateIdValidatorsMutationKey() {
  return ['eth', '/eth/v1/beacon/states/{state_id}/validators', 'POST'] as const
}

export function getPostEthV1BeaconStatesStateIdValidatorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.beacon.states>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconStatesStateIdValidatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .validators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconStatesStateIdValidators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']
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
  const mutationDefaults = getPostEthV1BeaconStatesStateIdValidatorsMutationOptions<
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

export function getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  params2: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']>[0],
) {
  return [
    'eth',
    '/eth/v1/beacon/states/{state_id}/validators/{validator_id}',
    params,
    params2,
  ] as const
}

export function getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  params2: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .validators(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdValidatorsValidatorId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  params2: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdValidatorsValidatorId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  params2: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdValidatorBalancesQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/validator_balances', params, keyArgs] as const
}

export function getEthV1BeaconStatesStateIdValidatorBalancesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdValidatorBalancesQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdValidatorBalancesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .validator_balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdValidatorBalances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdValidatorBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdValidatorBalancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdValidatorBalances<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdValidatorBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdValidatorBalancesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconStatesStateIdValidatorBalancesMutationKey() {
  return ['eth', '/eth/v1/beacon/states/{state_id}/validator_balances', 'POST'] as const
}

export function getPostEthV1BeaconStatesStateIdValidatorBalancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.beacon.states>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconStatesStateIdValidatorBalancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .validator_balances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconStatesStateIdValidatorBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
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
  const mutationDefaults = getPostEthV1BeaconStatesStateIdValidatorBalancesMutationOptions<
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

export function getPostEthV1BeaconStatesStateIdValidatorIdentitiesMutationKey() {
  return ['eth', '/eth/v1/beacon/states/{state_id}/validator_identities', 'POST'] as const
}

export function getPostEthV1BeaconStatesStateIdValidatorIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.beacon.states>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconStatesStateIdValidatorIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .validator_identities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconStatesStateIdValidatorIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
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
  const mutationDefaults = getPostEthV1BeaconStatesStateIdValidatorIdentitiesMutationOptions<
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

export function getPostEthV1BeaconStatesStateIdBuildersMutationKey() {
  return ['eth', '/eth/v1/beacon/states/{state_id}/builders', 'POST'] as const
}

export function getPostEthV1BeaconStatesStateIdBuildersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.beacon.states>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconStatesStateIdBuildersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.states(params).builders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconStatesStateIdBuilders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']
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
  const mutationDefaults = getPostEthV1BeaconStatesStateIdBuildersMutationOptions<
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

export function getEthV1BeaconStatesStateIdCommitteesQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/committees', params, keyArgs] as const
}

export function getEthV1BeaconStatesStateIdCommitteesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdCommitteesQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdCommitteesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdCommittees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdCommitteesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdCommittees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdCommitteesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdSyncCommitteesQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/sync_committees', params, keyArgs] as const
}

export function getEthV1BeaconStatesStateIdSyncCommitteesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdSyncCommitteesQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdSyncCommitteesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .sync_committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdSyncCommittees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdSyncCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdSyncCommitteesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdSyncCommittees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdSyncCommitteesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdSyncCommitteesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdPtcQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/ptc', params, keyArgs] as const
}

export function getEthV1BeaconStatesStateIdPtcQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdPtcQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdPtcQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .ptc.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdPtc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdPtcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdPtcQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdPtc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdPtcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdPtcQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdRandaoQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/randao', params, keyArgs] as const
}

export function getEthV1BeaconStatesStateIdRandaoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdRandaoQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdRandaoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .randao.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdRandao<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdRandaoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdRandaoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdRandao<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdRandaoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdRandaoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/pending_consolidations', params] as const
}

export function getEthV1BeaconStatesStateIdPendingConsolidationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .pending_consolidations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdPendingConsolidations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdPendingConsolidationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdPendingConsolidations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdPendingConsolidationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdPendingDepositsQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/pending_deposits', params] as const
}

export function getEthV1BeaconStatesStateIdPendingDepositsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdPendingDepositsQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdPendingDepositsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .pending_deposits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdPendingDeposits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdPendingDepositsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdPendingDepositsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdPendingDeposits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdPendingDepositsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdPendingDepositsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/pending_partial_withdrawals', params] as const
}

export function getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .pending_partial_withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdPendingPartialWithdrawals<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdPendingPartialWithdrawals<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdProposerLookaheadQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/proposer_lookahead', params] as const
}

export function getEthV1BeaconStatesStateIdProposerLookaheadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdProposerLookaheadQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdProposerLookaheadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .proposer_lookahead.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdProposerLookahead<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdProposerLookaheadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdProposerLookaheadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdProposerLookahead<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdProposerLookaheadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdProposerLookaheadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/builder_pending_withdrawals', params] as const
}

export function getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .builder_pending_withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdBuilderPendingWithdrawals<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdBuilderPendingWithdrawals<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/builder_pending_payments', params] as const
}

export function getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey>
  >({
    queryKey: getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .states(params)
        .builder_pending_payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconStatesStateIdBuilderPendingPayments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconStatesStateIdBuilderPendingPayments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconHeadersQueryKey(
  options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/headers', keyArgs] as const
}

export function getEthV1BeaconHeadersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconHeadersQueryKey>
  >({
    queryKey: getEthV1BeaconHeadersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.headers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconHeaders<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1BeaconHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconHeaders<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1BeaconHeadersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1BeaconHeadersBlockIdQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.headers>[0],
) {
  return ['eth', '/eth/v1/beacon/headers/{block_id}', params] as const
}

export function getEthV1BeaconHeadersBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.headers>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.headers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconHeadersBlockIdQueryKey>
  >({
    queryKey: getEthV1BeaconHeadersBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .headers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconHeadersBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.headers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconHeadersBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.headers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconHeadersBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconHeadersBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.headers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconHeadersBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.headers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconHeadersBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV2BeaconBlindedBlocksMutationKey() {
  return ['eth', '/eth/v2/beacon/blinded_blocks', 'POST'] as const
}

export function getPostEthV2BeaconBlindedBlocksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.blinded_blocks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.blinded_blocks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[0]
      options: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV2BeaconBlindedBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v2.beacon.blinded_blocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV2BeaconBlindedBlocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.blinded_blocks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.beacon.blinded_blocks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[0]
          options: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV2BeaconBlindedBlocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEthV2BeaconBlocksMutationKey() {
  return ['eth', '/eth/v2/beacon/blocks', 'POST'] as const
}

export function getPostEthV2BeaconBlocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.beacon.blocks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v2.beacon.blocks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v2.beacon.blocks.post>[0]
      options: Parameters<typeof client.eth.v2.beacon.blocks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV2BeaconBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v2.beacon.blocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV2BeaconBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.beacon.blocks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.beacon.blocks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v2.beacon.blocks.post>[0]
          options: Parameters<typeof client.eth.v2.beacon.blocks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV2BeaconBlocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconExecutionPayloadBidsMutationKey() {
  return ['eth', '/eth/v1/beacon/execution_payload_bids', 'POST'] as const
}

export function getPostEthV1BeaconExecutionPayloadBidsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_bids.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_bids.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[0]
      options: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconExecutionPayloadBidsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.execution_payload_bids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconExecutionPayloadBids<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_bids.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_bids.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[0]
          options: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1BeaconExecutionPayloadBidsMutationOptions<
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

export function getPostEthV1BeaconExecutionPayloadEnvelopesMutationKey() {
  return ['eth', '/eth/v1/beacon/execution_payload_envelopes', 'POST'] as const
}

export function getPostEthV1BeaconExecutionPayloadEnvelopesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[0]
      options: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconExecutionPayloadEnvelopesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.execution_payload_envelopes.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconExecutionPayloadEnvelopes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[0]
          options: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1BeaconExecutionPayloadEnvelopesMutationOptions<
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

export function getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0],
) {
  return ['eth', '/eth/v1/beacon/execution_payload_envelopes/{block_id}', params] as const
}

export function getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryKey>
  >({
    queryKey: getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .execution_payload_envelopes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconExecutionPayloadEnvelopesBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconExecutionPayloadEnvelopesBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconProposerPreferencesQueryKey(
  options?: Parameters<typeof client.eth.v1.beacon.proposer_preferences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/proposer_preferences', keyArgs] as const
}

export function getEthV1BeaconProposerPreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.beacon.proposer_preferences.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconProposerPreferencesQueryKey>
  >({
    queryKey: getEthV1BeaconProposerPreferencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.proposer_preferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconProposerPreferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconProposerPreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.proposer_preferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconProposerPreferencesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconProposerPreferences<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconProposerPreferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.proposer_preferences.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconProposerPreferencesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV2BeaconBlocksBlockIdQueryKey(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
) {
  return ['eth', '/eth/v2/beacon/blocks/{block_id}', params] as const
}

export function getEthV2BeaconBlocksBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2BeaconBlocksBlockIdQueryKey>
  >({
    queryKey: getEthV2BeaconBlocksBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.beacon
        .blocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2BeaconBlocksBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2BeaconBlocksBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV2BeaconBlocksBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV2BeaconBlocksBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2BeaconBlocksBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV2BeaconBlocksBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconBlocksBlockIdRootQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.blocks>[0],
) {
  return ['eth', '/eth/v1/beacon/blocks/{block_id}/root', params] as const
}

export function getEthV1BeaconBlocksBlockIdRootQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blocks>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconBlocksBlockIdRootQueryKey>
  >({
    queryKey: getEthV1BeaconBlocksBlockIdRootQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .blocks(params)
        .root.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconBlocksBlockIdRoot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconBlocksBlockIdRootQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconBlocksBlockIdRootQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconBlocksBlockIdRoot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconBlocksBlockIdRootQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconBlocksBlockIdRootQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV2BeaconBlocksBlockIdAttestationsQueryKey(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
) {
  return ['eth', '/eth/v2/beacon/blocks/{block_id}/attestations', params] as const
}

export function getEthV2BeaconBlocksBlockIdAttestationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2BeaconBlocksBlockIdAttestationsQueryKey>
  >({
    queryKey: getEthV2BeaconBlocksBlockIdAttestationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.beacon
        .blocks(params)
        .attestations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2BeaconBlocksBlockIdAttestations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2BeaconBlocksBlockIdAttestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV2BeaconBlocksBlockIdAttestationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV2BeaconBlocksBlockIdAttestations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2BeaconBlocksBlockIdAttestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV2BeaconBlocksBlockIdAttestationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconBlobsBlockIdQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.blobs>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/blobs/{block_id}', params, keyArgs] as const
}

export function getEthV1BeaconBlobsBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blobs>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconBlobsBlockIdQueryKey>
  >({
    queryKey: getEthV1BeaconBlobsBlockIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .blobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconBlobsBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconBlobsBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconBlobsBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconBlobsBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconBlobsBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconBlobsBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey(
  params: Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/debug/beacon/data_column_sidecars/{block_id}', params, keyArgs] as const
}

export function getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey>
  >({
    queryKey: getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.debug.beacon
        .data_column_sidecars(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1DebugBeaconDataColumnSidecarsBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1DebugBeaconDataColumnSidecarsBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconRewardsSyncCommitteeBlockIdMutationKey() {
  return ['eth', '/eth/v1/beacon/rewards/sync_committee/{block_id}', 'POST'] as const
}

export function getPostEthV1BeaconRewardsSyncCommitteeBlockIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.beacon.rewards.sync_committee>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconRewardsSyncCommitteeBlockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.rewards
        .sync_committee(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconRewardsSyncCommitteeBlockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.sync_committee>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']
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
  const mutationDefaults = getPostEthV1BeaconRewardsSyncCommitteeBlockIdMutationOptions<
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

export function getEthV1BeaconRewardsBlocksBlockIdQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0],
) {
  return ['eth', '/eth/v1/beacon/rewards/blocks/{block_id}', params] as const
}

export function getEthV1BeaconRewardsBlocksBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconRewardsBlocksBlockIdQueryKey>
  >({
    queryKey: getEthV1BeaconRewardsBlocksBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.rewards
        .blocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconRewardsBlocksBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconRewardsBlocksBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconRewardsBlocksBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconRewardsBlocksBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconRewardsBlocksBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconRewardsBlocksBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconRewardsAttestationsEpochMutationKey() {
  return ['eth', '/eth/v1/beacon/rewards/attestations/{epoch}', 'POST'] as const
}

export function getPostEthV1BeaconRewardsAttestationsEpochMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.beacon.rewards.attestations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconRewardsAttestationsEpochMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.rewards
        .attestations(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconRewardsAttestationsEpoch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.attestations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']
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
  const mutationDefaults = getPostEthV1BeaconRewardsAttestationsEpochMutationOptions<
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

export function getEthV1BeaconBlindedBlocksBlockIdQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0],
) {
  return ['eth', '/eth/v1/beacon/blinded_blocks/{block_id}', params] as const
}

export function getEthV1BeaconBlindedBlocksBlockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconBlindedBlocksBlockIdQueryKey>
  >({
    queryKey: getEthV1BeaconBlindedBlocksBlockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon
        .blinded_blocks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconBlindedBlocksBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconBlindedBlocksBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconBlindedBlocksBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconBlindedBlocksBlockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconBlindedBlocksBlockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconBlindedBlocksBlockIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconLightClientBootstrapBlockRootQueryKey(
  params: Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0],
) {
  return ['eth', '/eth/v1/beacon/light_client/bootstrap/{block_root}', params] as const
}

export function getEthV1BeaconLightClientBootstrapBlockRootQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconLightClientBootstrapBlockRootQueryKey>
  >({
    queryKey: getEthV1BeaconLightClientBootstrapBlockRootQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.light_client
        .bootstrap(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconLightClientBootstrapBlockRoot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconLightClientBootstrapBlockRootQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconLightClientBootstrapBlockRootQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconLightClientBootstrapBlockRoot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconLightClientBootstrapBlockRootQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconLightClientBootstrapBlockRootQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconLightClientUpdatesQueryKey(
  options: Parameters<typeof client.eth.v1.beacon.light_client.updates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/light_client/updates', keyArgs] as const
}

export function getEthV1BeaconLightClientUpdatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.eth.v1.beacon.light_client.updates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconLightClientUpdatesQueryKey>
  >({
    queryKey: getEthV1BeaconLightClientUpdatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.light_client.updates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconLightClientUpdates<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconLightClientUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.beacon.light_client.updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEthV1BeaconLightClientUpdatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconLightClientUpdates<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconLightClientUpdatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.beacon.light_client.updates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEthV1BeaconLightClientUpdatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconLightClientFinalityUpdateQueryKey() {
  return ['eth', '/eth/v1/beacon/light_client/finality_update'] as const
}

export function getEthV1BeaconLightClientFinalityUpdateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.beacon.light_client.finality_update.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconLightClientFinalityUpdateQueryKey>
  >({
    queryKey: getEthV1BeaconLightClientFinalityUpdateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.light_client.finality_update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconLightClientFinalityUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconLightClientFinalityUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.light_client.finality_update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconLightClientFinalityUpdateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconLightClientFinalityUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconLightClientFinalityUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.light_client.finality_update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconLightClientFinalityUpdateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1BeaconLightClientOptimisticUpdateQueryKey() {
  return ['eth', '/eth/v1/beacon/light_client/optimistic_update'] as const
}

export function getEthV1BeaconLightClientOptimisticUpdateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.beacon.light_client.optimistic_update.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconLightClientOptimisticUpdateQueryKey>
  >({
    queryKey: getEthV1BeaconLightClientOptimisticUpdateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.light_client.optimistic_update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconLightClientOptimisticUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconLightClientOptimisticUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.light_client.optimistic_update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconLightClientOptimisticUpdateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconLightClientOptimisticUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconLightClientOptimisticUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.light_client.optimistic_update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconLightClientOptimisticUpdateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV2BeaconPoolAttestationsQueryKey(
  options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v2/beacon/pool/attestations', keyArgs] as const
}

export function getEthV2BeaconPoolAttestationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2BeaconPoolAttestationsQueryKey>
  >({
    queryKey: getEthV2BeaconPoolAttestationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.beacon.pool.attestations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2BeaconPoolAttestations<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2BeaconPoolAttestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV2BeaconPoolAttestationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV2BeaconPoolAttestations<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2BeaconPoolAttestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV2BeaconPoolAttestationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV2BeaconPoolAttestationsMutationKey() {
  return ['eth', '/eth/v2/beacon/pool/attestations', 'POST'] as const
}

export function getPostEthV2BeaconPoolAttestationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[0]
      options: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV2BeaconPoolAttestationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v2.beacon.pool.attestations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV2BeaconPoolAttestations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[0]
          options: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV2BeaconPoolAttestationsMutationOptions<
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

export function getEthV1BeaconPoolPayloadAttestationsQueryKey(
  options?: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/pool/payload_attestations', keyArgs] as const
}

export function getEthV1BeaconPoolPayloadAttestationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconPoolPayloadAttestationsQueryKey>
  >({
    queryKey: getEthV1BeaconPoolPayloadAttestationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.pool.payload_attestations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconPoolPayloadAttestations<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconPoolPayloadAttestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconPoolPayloadAttestationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconPoolPayloadAttestations<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconPoolPayloadAttestationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconPoolPayloadAttestationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconPoolPayloadAttestationsMutationKey() {
  return ['eth', '/eth/v1/beacon/pool/payload_attestations', 'POST'] as const
}

export function getPostEthV1BeaconPoolPayloadAttestationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[0]
      options: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconPoolPayloadAttestationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.pool.payload_attestations.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconPoolPayloadAttestations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[0]
          options: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1BeaconPoolPayloadAttestationsMutationOptions<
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

export function getEthV2BeaconPoolAttesterSlashingsQueryKey() {
  return ['eth', '/eth/v2/beacon/pool/attester_slashings'] as const
}

export function getEthV2BeaconPoolAttesterSlashingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2BeaconPoolAttesterSlashingsQueryKey>
  >({
    queryKey: getEthV2BeaconPoolAttesterSlashingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.beacon.pool.attester_slashings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2BeaconPoolAttesterSlashings<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2BeaconPoolAttesterSlashingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV2BeaconPoolAttesterSlashingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV2BeaconPoolAttesterSlashings<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2BeaconPoolAttesterSlashingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV2BeaconPoolAttesterSlashingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV2BeaconPoolAttesterSlashingsMutationKey() {
  return ['eth', '/eth/v2/beacon/pool/attester_slashings', 'POST'] as const
}

export function getPostEthV2BeaconPoolAttesterSlashingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[0]
      options: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV2BeaconPoolAttesterSlashingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v2.beacon.pool.attester_slashings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV2BeaconPoolAttesterSlashings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[0]
          options: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV2BeaconPoolAttesterSlashingsMutationOptions<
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

export function getEthV1BeaconPoolProposerSlashingsQueryKey() {
  return ['eth', '/eth/v1/beacon/pool/proposer_slashings'] as const
}

export function getEthV1BeaconPoolProposerSlashingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconPoolProposerSlashingsQueryKey>
  >({
    queryKey: getEthV1BeaconPoolProposerSlashingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.pool.proposer_slashings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconPoolProposerSlashings<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconPoolProposerSlashingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconPoolProposerSlashingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconPoolProposerSlashings<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconPoolProposerSlashingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconPoolProposerSlashingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconPoolProposerSlashingsMutationKey() {
  return ['eth', '/eth/v1/beacon/pool/proposer_slashings', 'POST'] as const
}

export function getPostEthV1BeaconPoolProposerSlashingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[0]
      options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconPoolProposerSlashingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.pool.proposer_slashings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconPoolProposerSlashings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[0]
          options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1BeaconPoolProposerSlashingsMutationOptions<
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

export function getPostEthV1BeaconPoolSyncCommitteesMutationKey() {
  return ['eth', '/eth/v1/beacon/pool/sync_committees', 'POST'] as const
}

export function getPostEthV1BeaconPoolSyncCommitteesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.sync_committees.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.sync_committees.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[0]
      options?: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconPoolSyncCommitteesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.pool.sync_committees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconPoolSyncCommittees<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.sync_committees.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.sync_committees.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[0]
          options?: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1BeaconPoolSyncCommitteesMutationOptions<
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

export function getEthV1BeaconPoolVoluntaryExitsQueryKey() {
  return ['eth', '/eth/v1/beacon/pool/voluntary_exits'] as const
}

export function getEthV1BeaconPoolVoluntaryExitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconPoolVoluntaryExitsQueryKey>
  >({
    queryKey: getEthV1BeaconPoolVoluntaryExitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.pool.voluntary_exits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconPoolVoluntaryExits<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconPoolVoluntaryExitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconPoolVoluntaryExitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconPoolVoluntaryExits<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconPoolVoluntaryExitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconPoolVoluntaryExitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconPoolVoluntaryExitsMutationKey() {
  return ['eth', '/eth/v1/beacon/pool/voluntary_exits', 'POST'] as const
}

export function getPostEthV1BeaconPoolVoluntaryExitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[0]
      options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconPoolVoluntaryExitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.pool.voluntary_exits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconPoolVoluntaryExits<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[0]
          options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1BeaconPoolVoluntaryExitsMutationOptions<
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

export function getEthV1BeaconPoolBlsToExecutionChangesQueryKey() {
  return ['eth', '/eth/v1/beacon/pool/bls_to_execution_changes'] as const
}

export function getEthV1BeaconPoolBlsToExecutionChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1BeaconPoolBlsToExecutionChangesQueryKey>
  >({
    queryKey: getEthV1BeaconPoolBlsToExecutionChangesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.beacon.pool.bls_to_execution_changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1BeaconPoolBlsToExecutionChanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconPoolBlsToExecutionChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1BeaconPoolBlsToExecutionChangesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1BeaconPoolBlsToExecutionChanges<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1BeaconPoolBlsToExecutionChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1BeaconPoolBlsToExecutionChangesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1BeaconPoolBlsToExecutionChangesMutationKey() {
  return ['eth', '/eth/v1/beacon/pool/bls_to_execution_changes', 'POST'] as const
}

export function getPostEthV1BeaconPoolBlsToExecutionChangesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[0]
      options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1BeaconPoolBlsToExecutionChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.beacon.pool.bls_to_execution_changes.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1BeaconPoolBlsToExecutionChanges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[0]
          options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1BeaconPoolBlsToExecutionChangesMutationOptions<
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

export function getEthV2DebugBeaconStatesStateIdQueryKey(
  params: Parameters<typeof client.eth.v2.debug.beacon.states>[0],
) {
  return ['eth', '/eth/v2/debug/beacon/states/{state_id}', params] as const
}

export function getEthV2DebugBeaconStatesStateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.debug.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2DebugBeaconStatesStateIdQueryKey>
  >({
    queryKey: getEthV2DebugBeaconStatesStateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.debug.beacon
        .states(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2DebugBeaconStatesStateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.debug.beacon.states>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2DebugBeaconStatesStateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV2DebugBeaconStatesStateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV2DebugBeaconStatesStateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.debug.beacon.states>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2DebugBeaconStatesStateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV2DebugBeaconStatesStateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV2DebugBeaconHeadsQueryKey() {
  return ['eth', '/eth/v2/debug/beacon/heads'] as const
}

export function getEthV2DebugBeaconHeadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v2.debug.beacon.heads.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2DebugBeaconHeadsQueryKey>
  >({
    queryKey: getEthV2DebugBeaconHeadsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.debug.beacon.heads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2DebugBeaconHeads<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2DebugBeaconHeadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.debug.beacon.heads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV2DebugBeaconHeadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV2DebugBeaconHeads<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2DebugBeaconHeadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.debug.beacon.heads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV2DebugBeaconHeadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1DebugForkChoiceQueryKey() {
  return ['eth', '/eth/v1/debug/fork_choice'] as const
}

export function getEthV1DebugForkChoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.debug.fork_choice.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1DebugForkChoiceQueryKey>
  >({
    queryKey: getEthV1DebugForkChoiceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.debug.fork_choice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1DebugForkChoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1DebugForkChoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.debug.fork_choice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1DebugForkChoiceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1DebugForkChoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1DebugForkChoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.debug.fork_choice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1DebugForkChoiceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV2DebugForkChoiceQueryKey() {
  return ['eth', '/eth/v2/debug/fork_choice'] as const
}

export function getEthV2DebugForkChoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v2.debug.fork_choice.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2DebugForkChoiceQueryKey>
  >({
    queryKey: getEthV2DebugForkChoiceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.debug.fork_choice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2DebugForkChoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2DebugForkChoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.debug.fork_choice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV2DebugForkChoiceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV2DebugForkChoice<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2DebugForkChoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.debug.fork_choice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV2DebugForkChoiceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1NodeIdentityQueryKey() {
  return ['eth', '/eth/v1/node/identity'] as const
}

export function getEthV1NodeIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.node.identity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1NodeIdentityQueryKey>
  >({
    queryKey: getEthV1NodeIdentityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.node.identity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1NodeIdentity<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodeIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.identity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1NodeIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1NodeIdentity<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodeIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.identity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1NodeIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1NodePeersQueryKey(
  options?: Parameters<typeof client.eth.v1.node.peers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/node/peers', keyArgs] as const
}

export function getEthV1NodePeersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.node.peers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1NodePeersQueryKey>
  >({
    queryKey: getEthV1NodePeersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.node.peers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1NodePeers<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodePeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.peers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1NodePeersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1NodePeers<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodePeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.peers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1NodePeersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1NodePeersPeerIdQueryKey(
  params: Parameters<typeof client.eth.v1.node.peers>[0],
) {
  return ['eth', '/eth/v1/node/peers/{peer_id}', params] as const
}

export function getEthV1NodePeersPeerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.node.peers>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.node.peers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1NodePeersPeerIdQueryKey>
  >({
    queryKey: getEthV1NodePeersPeerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.node
        .peers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1NodePeersPeerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.node.peers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodePeersPeerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.node.peers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1NodePeersPeerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1NodePeersPeerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.node.peers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodePeersPeerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.node.peers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1NodePeersPeerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1NodePeerCountQueryKey() {
  return ['eth', '/eth/v1/node/peer_count'] as const
}

export function getEthV1NodePeerCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.node.peer_count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1NodePeerCountQueryKey>
  >({
    queryKey: getEthV1NodePeerCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.node.peer_count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1NodePeerCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodePeerCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.peer_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1NodePeerCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1NodePeerCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodePeerCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.peer_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1NodePeerCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1NodeVersionQueryKey() {
  return ['eth', '/eth/v1/node/version'] as const
}

export function getEthV1NodeVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.node.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1NodeVersionQueryKey>
  >({
    queryKey: getEthV1NodeVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.node.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1NodeVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.node.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodeVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1NodeVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1NodeVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.node.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodeVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1NodeVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV2NodeVersionQueryKey() {
  return ['eth', '/eth/v2/node/version'] as const
}

export function getEthV2NodeVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.node.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v2.node.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2NodeVersionQueryKey>
  >({
    queryKey: getEthV2NodeVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.node.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2NodeVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.node.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.node.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2NodeVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV2NodeVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV2NodeVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.node.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.node.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2NodeVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV2NodeVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1NodeSyncingQueryKey() {
  return ['eth', '/eth/v1/node/syncing'] as const
}

export function getEthV1NodeSyncingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.node.syncing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1NodeSyncingQueryKey>
  >({
    queryKey: getEthV1NodeSyncingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.node.syncing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1NodeSyncing<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodeSyncingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.syncing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1NodeSyncingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1NodeSyncing<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodeSyncingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.syncing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1NodeSyncingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1NodeHealthQueryKey(
  options?: Parameters<typeof client.eth.v1.node.health.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/node/health', keyArgs] as const
}

export function getEthV1NodeHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.node.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1NodeHealthQueryKey>
  >({
    queryKey: getEthV1NodeHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.node.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1NodeHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodeHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1NodeHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1NodeHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.node.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1NodeHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1NodeHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1ConfigForkScheduleQueryKey() {
  return ['eth', '/eth/v1/config/fork_schedule'] as const
}

export function getEthV1ConfigForkScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.config.fork_schedule.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1ConfigForkScheduleQueryKey>
  >({
    queryKey: getEthV1ConfigForkScheduleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.config.fork_schedule.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1ConfigForkSchedule<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ConfigForkScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.fork_schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1ConfigForkScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1ConfigForkSchedule<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ConfigForkScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.fork_schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1ConfigForkScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1ConfigSpecQueryKey() {
  return ['eth', '/eth/v1/config/spec'] as const
}

export function getEthV1ConfigSpecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>['error'], null>,
>(options?: Parameters<typeof client.eth.v1.config.spec.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1ConfigSpecQueryKey>
  >({
    queryKey: getEthV1ConfigSpecQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.config.spec.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1ConfigSpec<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ConfigSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.spec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1ConfigSpecQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1ConfigSpec<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ConfigSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.spec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1ConfigSpecQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEthV1ConfigDepositContractQueryKey() {
  return ['eth', '/eth/v1/config/deposit_contract'] as const
}

export function getEthV1ConfigDepositContractQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.eth.v1.config.deposit_contract.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1ConfigDepositContractQueryKey>
  >({
    queryKey: getEthV1ConfigDepositContractQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.config.deposit_contract.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1ConfigDepositContract<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ConfigDepositContractQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.deposit_contract.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEthV1ConfigDepositContractQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1ConfigDepositContract<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ConfigDepositContractQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.deposit_contract.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEthV1ConfigDepositContractQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEthV1ValidatorDutiesAttesterEpochMutationKey() {
  return ['eth', '/eth/v1/validator/duties/attester/{epoch}', 'POST'] as const
}

export function getPostEthV1ValidatorDutiesAttesterEpochMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.validator.duties.attester>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorDutiesAttesterEpochMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.duties
        .attester(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorDutiesAttesterEpoch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.attester>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.eth.v1.validator.duties.attester>['post']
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
  const mutationDefaults = getPostEthV1ValidatorDutiesAttesterEpochMutationOptions<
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

export function getEthV1ValidatorDutiesProposerEpochQueryKey(
  params: Parameters<typeof client.eth.v1.validator.duties.proposer>[0],
) {
  return ['eth', '/eth/v1/validator/duties/proposer/{epoch}', params] as const
}

export function getEthV1ValidatorDutiesProposerEpochQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.proposer>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorDutiesProposerEpochQueryKey>
  >({
    queryKey: getEthV1ValidatorDutiesProposerEpochQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.validator.duties
        .proposer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1ValidatorDutiesProposerEpoch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.proposer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorDutiesProposerEpochQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1ValidatorDutiesProposerEpochQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1ValidatorDutiesProposerEpoch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.proposer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorDutiesProposerEpochQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1ValidatorDutiesProposerEpochQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV2ValidatorDutiesProposerEpochQueryKey(
  params: Parameters<typeof client.eth.v2.validator.duties.proposer>[0],
) {
  return ['eth', '/eth/v2/validator/duties/proposer/{epoch}', params] as const
}

export function getEthV2ValidatorDutiesProposerEpochQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.validator.duties.proposer>[0],
  options?: Parameters<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2ValidatorDutiesProposerEpochQueryKey>
  >({
    queryKey: getEthV2ValidatorDutiesProposerEpochQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.validator.duties
        .proposer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2ValidatorDutiesProposerEpoch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.validator.duties.proposer>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2ValidatorDutiesProposerEpochQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV2ValidatorDutiesProposerEpochQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV2ValidatorDutiesProposerEpoch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.validator.duties.proposer>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2ValidatorDutiesProposerEpochQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV2ValidatorDutiesProposerEpochQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorDutiesSyncEpochMutationKey() {
  return ['eth', '/eth/v1/validator/duties/sync/{epoch}', 'POST'] as const
}

export function getPostEthV1ValidatorDutiesSyncEpochMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.validator.duties.sync>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorDutiesSyncEpochMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.duties.sync(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorDutiesSyncEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.sync>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[0]
          options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorDutiesSyncEpochMutationOptions<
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

export function getPostEthV1ValidatorDutiesPtcEpochMutationKey() {
  return ['eth', '/eth/v1/validator/duties/ptc/{epoch}', 'POST'] as const
}

export function getPostEthV1ValidatorDutiesPtcEpochMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.validator.duties.ptc>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorDutiesPtcEpochMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.duties.ptc(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorDutiesPtcEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.ptc>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[0]
          options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorDutiesPtcEpochMutationOptions<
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

export function getEthV3ValidatorBlocksSlotQueryKey(
  params: Parameters<typeof client.eth.v3.validator.blocks>[0],
  options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v3/validator/blocks/{slot}', params, keyArgs] as const
}

export function getEthV3ValidatorBlocksSlotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v3.validator.blocks>[0],
  options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV3ValidatorBlocksSlotQueryKey>
  >({
    queryKey: getEthV3ValidatorBlocksSlotQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v3.validator
        .blocks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV3ValidatorBlocksSlot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v3.validator.blocks>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV3ValidatorBlocksSlotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEthV3ValidatorBlocksSlotQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV3ValidatorBlocksSlot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v3.validator.blocks>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV3ValidatorBlocksSlotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEthV3ValidatorBlocksSlotQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV4ValidatorBlocksSlotMutationKey() {
  return ['eth', '/eth/v4/validator/blocks/{slot}', 'POST'] as const
}

export function getPostEthV4ValidatorBlocksSlotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v4.validator.blocks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v4.validator.blocks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v4.validator.blocks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[0]
      options: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV4ValidatorBlocksSlotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v4.validator.blocks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV4ValidatorBlocksSlot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v4.validator.blocks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v4.validator.blocks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v4.validator.blocks>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[0]
          options: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV4ValidatorBlocksSlotMutationOptions<TError, TOnMutateResult>(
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

export function getEthV1ValidatorAttestationDataQueryKey(
  options: Parameters<typeof client.eth.v1.validator.attestation_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/validator/attestation_data', keyArgs] as const
}

export function getEthV1ValidatorAttestationDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.eth.v1.validator.attestation_data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorAttestationDataQueryKey>
  >({
    queryKey: getEthV1ValidatorAttestationDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.validator.attestation_data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1ValidatorAttestationData<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorAttestationDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.validator.attestation_data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEthV1ValidatorAttestationDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1ValidatorAttestationData<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorAttestationDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.validator.attestation_data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEthV1ValidatorAttestationDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1ValidatorPayloadAttestationDataQueryKey(
  options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/validator/payload_attestation_data', keyArgs] as const
}

export function getEthV1ValidatorPayloadAttestationDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorPayloadAttestationDataQueryKey>
  >({
    queryKey: getEthV1ValidatorPayloadAttestationDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.validator.payload_attestation_data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1ValidatorPayloadAttestationData<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorPayloadAttestationDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEthV1ValidatorPayloadAttestationDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1ValidatorPayloadAttestationData<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorPayloadAttestationDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEthV1ValidatorPayloadAttestationDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV2ValidatorAggregateAttestationQueryKey(
  options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v2/validator/aggregate_attestation', keyArgs] as const
}

export function getEthV2ValidatorAggregateAttestationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV2ValidatorAggregateAttestationQueryKey>
  >({
    queryKey: getEthV2ValidatorAggregateAttestationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v2.validator.aggregate_attestation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV2ValidatorAggregateAttestation<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2ValidatorAggregateAttestationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEthV2ValidatorAggregateAttestationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV2ValidatorAggregateAttestation<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV2ValidatorAggregateAttestationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEthV2ValidatorAggregateAttestationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV2ValidatorAggregateAndProofsMutationKey() {
  return ['eth', '/eth/v2/validator/aggregate_and_proofs', 'POST'] as const
}

export function getPostEthV2ValidatorAggregateAndProofsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_and_proofs.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_and_proofs.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[0]
      options: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV2ValidatorAggregateAndProofsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v2.validator.aggregate_and_proofs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV2ValidatorAggregateAndProofs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_and_proofs.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_and_proofs.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[0]
          options: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV2ValidatorAggregateAndProofsMutationOptions<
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

export function getPostEthV1ValidatorBeaconCommitteeSubscriptionsMutationKey() {
  return ['eth', '/eth/v1/validator/beacon_committee_subscriptions', 'POST'] as const
}

export function getPostEthV1ValidatorBeaconCommitteeSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorBeaconCommitteeSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.beacon_committee_subscriptions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorBeaconCommitteeSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>[0]
          options?: Parameters<
            typeof client.eth.v1.validator.beacon_committee_subscriptions.post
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
  const mutationDefaults = getPostEthV1ValidatorBeaconCommitteeSubscriptionsMutationOptions<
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

export function getPostEthV1ValidatorSyncCommitteeSubscriptionsMutationKey() {
  return ['eth', '/eth/v1/validator/sync_committee_subscriptions', 'POST'] as const
}

export function getPostEthV1ValidatorSyncCommitteeSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorSyncCommitteeSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.sync_committee_subscriptions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorSyncCommitteeSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[0]
          options?: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorSyncCommitteeSubscriptionsMutationOptions<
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

export function getPostEthV1ValidatorBeaconCommitteeSelectionsMutationKey() {
  return ['eth', '/eth/v1/validator/beacon_committee_selections', 'POST'] as const
}

export function getPostEthV1ValidatorBeaconCommitteeSelectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_selections.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_selections.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorBeaconCommitteeSelectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.beacon_committee_selections.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorBeaconCommitteeSelections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_selections.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_selections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[0]
          options?: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorBeaconCommitteeSelectionsMutationOptions<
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

export function getEthV1ValidatorSyncCommitteeContributionQueryKey(
  options: Parameters<typeof client.eth.v1.validator.sync_committee_contribution.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/validator/sync_committee_contribution', keyArgs] as const
}

export function getEthV1ValidatorSyncCommitteeContributionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.eth.v1.validator.sync_committee_contribution.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorSyncCommitteeContributionQueryKey>
  >({
    queryKey: getEthV1ValidatorSyncCommitteeContributionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.validator.sync_committee_contribution.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1ValidatorSyncCommitteeContribution<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorSyncCommitteeContributionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.validator.sync_committee_contribution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEthV1ValidatorSyncCommitteeContributionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1ValidatorSyncCommitteeContribution<
  TData = Extract<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorSyncCommitteeContributionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.validator.sync_committee_contribution.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEthV1ValidatorSyncCommitteeContributionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEthV1ValidatorSyncCommitteeSelectionsMutationKey() {
  return ['eth', '/eth/v1/validator/sync_committee_selections', 'POST'] as const
}

export function getPostEthV1ValidatorSyncCommitteeSelectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_selections.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_selections.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorSyncCommitteeSelectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.sync_committee_selections.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorSyncCommitteeSelections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_selections.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_selections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[0]
          options?: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorSyncCommitteeSelectionsMutationOptions<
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

export function getPostEthV1ValidatorContributionAndProofsMutationKey() {
  return ['eth', '/eth/v1/validator/contribution_and_proofs', 'POST'] as const
}

export function getPostEthV1ValidatorContributionAndProofsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.contribution_and_proofs.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.contribution_and_proofs.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorContributionAndProofsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.contribution_and_proofs.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorContributionAndProofs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.contribution_and_proofs.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.contribution_and_proofs.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[0]
          options?: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorContributionAndProofsMutationOptions<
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

export function getPostEthV1ValidatorPrepareBeaconProposerMutationKey() {
  return ['eth', '/eth/v1/validator/prepare_beacon_proposer', 'POST'] as const
}

export function getPostEthV1ValidatorPrepareBeaconProposerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.prepare_beacon_proposer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.prepare_beacon_proposer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorPrepareBeaconProposerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.prepare_beacon_proposer.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorPrepareBeaconProposer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.prepare_beacon_proposer.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.prepare_beacon_proposer.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[0]
          options?: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorPrepareBeaconProposerMutationOptions<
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

export function getPostEthV1ValidatorRegisterValidatorMutationKey() {
  return ['eth', '/eth/v1/validator/register_validator', 'POST'] as const
}

export function getPostEthV1ValidatorRegisterValidatorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.register_validator.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.register_validator.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.register_validator.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.register_validator.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorRegisterValidatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.register_validator.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorRegisterValidator<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.register_validator.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.register_validator.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.register_validator.post>[0]
          options?: Parameters<typeof client.eth.v1.validator.register_validator.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorRegisterValidatorMutationOptions<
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

export function getPostEthV1ValidatorProposerPreferencesMutationKey() {
  return ['eth', '/eth/v1/validator/proposer_preferences', 'POST'] as const
}

export function getPostEthV1ValidatorProposerPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.proposer_preferences.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.proposer_preferences.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[0]
      options: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorProposerPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.proposer_preferences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorProposerPreferences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.proposer_preferences.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.proposer_preferences.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[0]
          options: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorProposerPreferencesMutationOptions<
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

export function getPostEthV1ValidatorBuilderPreferencesMutationKey() {
  return ['eth', '/eth/v1/validator/builder_preferences', 'POST'] as const
}

export function getPostEthV1ValidatorBuilderPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.builder_preferences.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.builder_preferences.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[0]
      options: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorBuilderPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.builder_preferences.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorBuilderPreferences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.builder_preferences.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.eth.v1.validator.builder_preferences.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[0]
          options: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorBuilderPreferencesMutationOptions<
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

export function getPostEthV1ValidatorLivenessEpochMutationKey() {
  return ['eth', '/eth/v1/validator/liveness/{epoch}', 'POST'] as const
}

export function getPostEthV1ValidatorLivenessEpochMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.liveness>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.eth.v1.validator.liveness>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.liveness>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[0]
      options?: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEthV1ValidatorLivenessEpochMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eth.v1.validator.liveness(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEthV1ValidatorLivenessEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.liveness>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.eth.v1.validator.liveness>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.liveness>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[0]
          options?: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEthV1ValidatorLivenessEpochMutationOptions<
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

export function getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryKey(
  params: Parameters<typeof client.eth.v1.validator.execution_payload_envelopes>[0],
  params2: Parameters<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>[0],
) {
  return [
    'eth',
    '/eth/v1/validator/execution_payload_envelopes/{slot}/{beacon_block_root}',
    params,
    params2,
  ] as const
}

export function getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.execution_payload_envelopes>[0],
  params2: Parameters<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryKey>
  >({
    queryKey: getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.validator
        .execution_payload_envelopes(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.execution_payload_envelopes>[0],
  params2: Parameters<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.execution_payload_envelopes>[0],
  params2: Parameters<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEthV1EventsQueryKey(options: Parameters<typeof client.eth.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/events', keyArgs] as const
}

export function getEthV1EventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.events.get>>['error'], null>,
>(options: Parameters<typeof client.eth.v1.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEthV1EventsQueryKey>
  >({
    queryKey: getEthV1EventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eth.v1.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEthV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEthV1EventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEthV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEthV1EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEthV1EventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
