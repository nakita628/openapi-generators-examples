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

export function getEthKey() {
  return ['eth'] as const
}

export function getEthV1BeaconGenesisQueryKey() {
  return ['eth', '/eth/v1/beacon/genesis'] as const
}

export function getEthV1BeaconGenesisQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.genesis.get>[0],
) {
  return {
    queryKey: getEthV1BeaconGenesisQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.genesis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconGenesisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.genesis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1BeaconGenesisQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.genesis.get({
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

export function getEthV1BeaconStatesStateIdRootQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/root', toValue(params)] as const
}

export function getEthV1BeaconStatesStateIdRootQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdRootQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .root.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdRootQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdRootQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .root.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdForkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/fork', toValue(params)] as const
}

export function getEthV1BeaconStatesStateIdForkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdForkQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .fork.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdForkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdForkQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .fork.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/finality_checkpoints', toValue(params)] as const
}

export function getEthV1BeaconStatesStateIdFinalityCheckpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .finality_checkpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdFinalityCheckpointsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .finality_checkpoints.get({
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

export function getEthV1BeaconStatesStateIdValidatorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/validators', toValue(params), keyArgs] as const
}

export function getEthV1BeaconStatesStateIdValidatorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdValidatorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .validators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdValidatorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1BeaconStatesStateIdValidatorsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .validators.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>) {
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
        .states(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']>[0]
  >,
) {
  return [
    'eth',
    '/eth/v1/beacon/states/{state_id}/validators/{validator_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .validators(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1BeaconStatesStateIdValidatorsValidatorIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .validators(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdValidatorBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'eth',
    '/eth/v1/beacon/states/{state_id}/validator_balances',
    toValue(params),
    keyArgs,
  ] as const
}

export function getEthV1BeaconStatesStateIdValidatorBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdValidatorBalancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .validator_balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdValidatorBalancesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1BeaconStatesStateIdValidatorBalancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .validator_balances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>) {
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
        .states(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>) {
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
        .states(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>) {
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
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .builders.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/committees', toValue(params), keyArgs] as const
}

export function getEthV1BeaconStatesStateIdCommitteesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdCommitteesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdCommitteesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1BeaconStatesStateIdCommitteesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .committees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdSyncCommitteesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'eth',
    '/eth/v1/beacon/states/{state_id}/sync_committees',
    toValue(params),
    keyArgs,
  ] as const
}

export function getEthV1BeaconStatesStateIdSyncCommitteesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdSyncCommitteesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .sync_committees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdSyncCommitteesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1BeaconStatesStateIdSyncCommitteesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .sync_committees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdPtcQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/ptc', toValue(params), keyArgs] as const
}

export function getEthV1BeaconStatesStateIdPtcQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdPtcQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .ptc.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdPtcQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdPtcQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .ptc.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdRandaoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/randao', toValue(params), keyArgs] as const
}

export function getEthV1BeaconStatesStateIdRandaoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdRandaoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .randao.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdRandaoQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdRandaoQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .randao.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return [
    'eth',
    '/eth/v1/beacon/states/{state_id}/pending_consolidations',
    toValue(params),
  ] as const
}

export function getEthV1BeaconStatesStateIdPendingConsolidationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .pending_consolidations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdPendingConsolidationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .pending_consolidations.get({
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

export function getEthV1BeaconStatesStateIdPendingDepositsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/pending_deposits', toValue(params)] as const
}

export function getEthV1BeaconStatesStateIdPendingDepositsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdPendingDepositsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .pending_deposits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdPendingDepositsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdPendingDepositsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .pending_deposits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return [
    'eth',
    '/eth/v1/beacon/states/{state_id}/pending_partial_withdrawals',
    toValue(params),
  ] as const
}

export function getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .pending_partial_withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1BeaconStatesStateIdPendingPartialWithdrawalsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .pending_partial_withdrawals.get({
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

export function getEthV1BeaconStatesStateIdProposerLookaheadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/proposer_lookahead', toValue(params)] as const
}

export function getEthV1BeaconStatesStateIdProposerLookaheadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdProposerLookaheadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .proposer_lookahead.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdProposerLookaheadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdProposerLookaheadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .proposer_lookahead.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return [
    'eth',
    '/eth/v1/beacon/states/{state_id}/builder_pending_withdrawals',
    toValue(params),
  ] as const
}

export function getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .builder_pending_withdrawals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1BeaconStatesStateIdBuilderPendingWithdrawalsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .builder_pending_withdrawals.get({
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

export function getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
) {
  return [
    'eth',
    '/eth/v1/beacon/states/{state_id}/builder_pending_payments',
    toValue(params),
  ] as const
}

export function getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .states(toValue(params))
        .builder_pending_payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconStatesStateIdBuilderPendingPaymentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .states(toValue(params))
          .builder_pending_payments.get({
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

export function getEthV1BeaconHeadersQueryKey(
  options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/headers', keyArgs] as const
}

export function getEthV1BeaconHeadersQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0],
) {
  return {
    queryKey: getEthV1BeaconHeadersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.headers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconHeadersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1BeaconHeadersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.headers.get({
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

export function getEthV1BeaconHeadersBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.headers>[0]>,
) {
  return ['eth', '/eth/v1/beacon/headers/{block_id}', toValue(params)] as const
}

export function getEthV1BeaconHeadersBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.headers>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.headers>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconHeadersBlockIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .headers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.headers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconHeadersBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconHeadersBlockIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .headers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0]>,
) {
  return ['eth', '/eth/v1/beacon/execution_payload_envelopes/{block_id}', toValue(params)] as const
}

export function getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .execution_payload_envelopes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconExecutionPayloadEnvelopesBlockIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .execution_payload_envelopes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getEthV1BeaconProposerPreferencesQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.proposer_preferences.get>[0],
) {
  return {
    queryKey: getEthV1BeaconProposerPreferencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.proposer_preferences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconProposerPreferencesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1BeaconProposerPreferencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.proposer_preferences.get({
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

export function getEthV2BeaconBlocksBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.beacon.blocks>[0]>,
) {
  return ['eth', '/eth/v2/beacon/blocks/{block_id}', toValue(params)] as const
}

export function getEthV2BeaconBlocksBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.beacon.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV2BeaconBlocksBlockIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.beacon
        .blocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.beacon.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2BeaconBlocksBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV2BeaconBlocksBlockIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.beacon
          .blocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconBlocksBlockIdRootQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blocks>[0]>,
) {
  return ['eth', '/eth/v1/beacon/blocks/{block_id}/root', toValue(params)] as const
}

export function getEthV1BeaconBlocksBlockIdRootQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconBlocksBlockIdRootQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .blocks(toValue(params))
        .root.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconBlocksBlockIdRootQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconBlocksBlockIdRootQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .blocks(toValue(params))
          .root.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV2BeaconBlocksBlockIdAttestationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.beacon.blocks>[0]>,
) {
  return ['eth', '/eth/v2/beacon/blocks/{block_id}/attestations', toValue(params)] as const
}

export function getEthV2BeaconBlocksBlockIdAttestationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.beacon.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV2BeaconBlocksBlockIdAttestationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.beacon
        .blocks(toValue(params))
        .attestations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.beacon.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2BeaconBlocksBlockIdAttestationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV2BeaconBlocksBlockIdAttestationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.beacon
          .blocks(toValue(params))
          .attestations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconBlobsBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blobs>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/blobs/{block_id}', toValue(params), keyArgs] as const
}

export function getEthV1BeaconBlobsBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blobs>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconBlobsBlockIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .blobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconBlobsBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconBlobsBlockIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .blobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'eth',
    '/eth/v1/debug/beacon/data_column_sidecars/{block_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0]>,
  options?: Parameters<
    ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.debug.beacon
        .data_column_sidecars(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1DebugBeaconDataColumnSidecarsBlockIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.debug.beacon
          .data_column_sidecars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.rewards.sync_committee>[0]>) {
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
        .sync_committee(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.rewards.sync_committee>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0]>,
) {
  return ['eth', '/eth/v1/beacon/rewards/blocks/{block_id}', toValue(params)] as const
}

export function getEthV1BeaconRewardsBlocksBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconRewardsBlocksBlockIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.rewards
        .blocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconRewardsBlocksBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconRewardsBlocksBlockIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.rewards
          .blocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.rewards.attestations>[0]>) {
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
        .attestations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.rewards.attestations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0]>,
) {
  return ['eth', '/eth/v1/beacon/blinded_blocks/{block_id}', toValue(params)] as const
}

export function getEthV1BeaconBlindedBlocksBlockIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconBlindedBlocksBlockIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon
        .blinded_blocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconBlindedBlocksBlockIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconBlindedBlocksBlockIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon
          .blinded_blocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1BeaconLightClientBootstrapBlockRootQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0]>,
) {
  return ['eth', '/eth/v1/beacon/light_client/bootstrap/{block_root}', toValue(params)] as const
}

export function getEthV1BeaconLightClientBootstrapBlockRootQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1BeaconLightClientBootstrapBlockRootQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.light_client
        .bootstrap(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconLightClientBootstrapBlockRootQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1BeaconLightClientBootstrapBlockRootQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.light_client
          .bootstrap(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getEthV1BeaconLightClientUpdatesQueryOptions(
  options: Parameters<typeof client.eth.v1.beacon.light_client.updates.get>[0],
) {
  return {
    queryKey: getEthV1BeaconLightClientUpdatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.light_client.updates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconLightClientUpdatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1BeaconLightClientUpdatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.light_client.updates.get({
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

export function getEthV1BeaconLightClientFinalityUpdateQueryKey() {
  return ['eth', '/eth/v1/beacon/light_client/finality_update'] as const
}

export function getEthV1BeaconLightClientFinalityUpdateQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.light_client.finality_update.get>[0],
) {
  return {
    queryKey: getEthV1BeaconLightClientFinalityUpdateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.light_client.finality_update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconLightClientFinalityUpdateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1BeaconLightClientFinalityUpdateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.light_client.finality_update.get({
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

export function getEthV1BeaconLightClientOptimisticUpdateQueryKey() {
  return ['eth', '/eth/v1/beacon/light_client/optimistic_update'] as const
}

export function getEthV1BeaconLightClientOptimisticUpdateQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.light_client.optimistic_update.get>[0],
) {
  return {
    queryKey: getEthV1BeaconLightClientOptimisticUpdateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.light_client.optimistic_update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconLightClientOptimisticUpdateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1BeaconLightClientOptimisticUpdateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.light_client.optimistic_update.get({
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

export function getEthV2BeaconPoolAttestationsQueryKey(
  options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v2/beacon/pool/attestations', keyArgs] as const
}

export function getEthV2BeaconPoolAttestationsQueryOptions(
  options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0],
) {
  return {
    queryKey: getEthV2BeaconPoolAttestationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.beacon.pool.attestations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2BeaconPoolAttestationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV2BeaconPoolAttestationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.beacon.pool.attestations.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getEthV1BeaconPoolPayloadAttestationsQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.get>[0],
) {
  return {
    queryKey: getEthV1BeaconPoolPayloadAttestationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.pool.payload_attestations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconPoolPayloadAttestationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1BeaconPoolPayloadAttestationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.pool.payload_attestations.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getEthV2BeaconPoolAttesterSlashingsQueryOptions(
  options?: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.get>[0],
) {
  return {
    queryKey: getEthV2BeaconPoolAttesterSlashingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.beacon.pool.attester_slashings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2BeaconPoolAttesterSlashingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV2BeaconPoolAttesterSlashingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.beacon.pool.attester_slashings.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getEthV1BeaconPoolProposerSlashingsQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.get>[0],
) {
  return {
    queryKey: getEthV1BeaconPoolProposerSlashingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.pool.proposer_slashings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconPoolProposerSlashingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1BeaconPoolProposerSlashingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.pool.proposer_slashings.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getEthV1BeaconPoolVoluntaryExitsQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.get>[0],
) {
  return {
    queryKey: getEthV1BeaconPoolVoluntaryExitsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.pool.voluntary_exits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconPoolVoluntaryExitsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1BeaconPoolVoluntaryExitsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.pool.voluntary_exits.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getEthV1BeaconPoolBlsToExecutionChangesQueryOptions(
  options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>[0],
) {
  return {
    queryKey: getEthV1BeaconPoolBlsToExecutionChangesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.beacon.pool.bls_to_execution_changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1BeaconPoolBlsToExecutionChangesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1BeaconPoolBlsToExecutionChangesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.beacon.pool.bls_to_execution_changes.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.debug.beacon.states>[0]>,
) {
  return ['eth', '/eth/v2/debug/beacon/states/{state_id}', toValue(params)] as const
}

export function getEthV2DebugBeaconStatesStateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.debug.beacon.states>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV2DebugBeaconStatesStateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.debug.beacon
        .states(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.debug.beacon.states>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2DebugBeaconStatesStateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV2DebugBeaconStatesStateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.debug.beacon
          .states(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV2DebugBeaconHeadsQueryKey() {
  return ['eth', '/eth/v2/debug/beacon/heads'] as const
}

export function getEthV2DebugBeaconHeadsQueryOptions(
  options?: Parameters<typeof client.eth.v2.debug.beacon.heads.get>[0],
) {
  return {
    queryKey: getEthV2DebugBeaconHeadsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.debug.beacon.heads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2DebugBeaconHeadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.debug.beacon.heads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV2DebugBeaconHeadsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.debug.beacon.heads.get({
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

export function getEthV1DebugForkChoiceQueryKey() {
  return ['eth', '/eth/v1/debug/fork_choice'] as const
}

export function getEthV1DebugForkChoiceQueryOptions(
  options?: Parameters<typeof client.eth.v1.debug.fork_choice.get>[0],
) {
  return {
    queryKey: getEthV1DebugForkChoiceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.debug.fork_choice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1DebugForkChoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.debug.fork_choice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1DebugForkChoiceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.debug.fork_choice.get({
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

export function getEthV2DebugForkChoiceQueryKey() {
  return ['eth', '/eth/v2/debug/fork_choice'] as const
}

export function getEthV2DebugForkChoiceQueryOptions(
  options?: Parameters<typeof client.eth.v2.debug.fork_choice.get>[0],
) {
  return {
    queryKey: getEthV2DebugForkChoiceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.debug.fork_choice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2DebugForkChoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.debug.fork_choice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV2DebugForkChoiceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.debug.fork_choice.get({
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

export function getEthV1NodeIdentityQueryKey() {
  return ['eth', '/eth/v1/node/identity'] as const
}

export function getEthV1NodeIdentityQueryOptions(
  options?: Parameters<typeof client.eth.v1.node.identity.get>[0],
) {
  return {
    queryKey: getEthV1NodeIdentityQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.node.identity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1NodeIdentityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.identity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1NodeIdentityQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.node.identity.get({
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

export function getEthV1NodePeersQueryKey(
  options?: Parameters<typeof client.eth.v1.node.peers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/node/peers', keyArgs] as const
}

export function getEthV1NodePeersQueryOptions(
  options?: Parameters<typeof client.eth.v1.node.peers.get>[0],
) {
  return {
    queryKey: getEthV1NodePeersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.node.peers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1NodePeersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.peers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1NodePeersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.node.peers.get({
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

export function getEthV1NodePeersPeerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.node.peers>[0]>,
) {
  return ['eth', '/eth/v1/node/peers/{peer_id}', toValue(params)] as const
}

export function getEthV1NodePeersPeerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.node.peers>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.node.peers>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1NodePeersPeerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.node
        .peers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.node.peers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1NodePeersPeerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1NodePeersPeerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.node
          .peers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1NodePeerCountQueryKey() {
  return ['eth', '/eth/v1/node/peer_count'] as const
}

export function getEthV1NodePeerCountQueryOptions(
  options?: Parameters<typeof client.eth.v1.node.peer_count.get>[0],
) {
  return {
    queryKey: getEthV1NodePeerCountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.node.peer_count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1NodePeerCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.peer_count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1NodePeerCountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.node.peer_count.get({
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

export function getEthV1NodeVersionQueryKey() {
  return ['eth', '/eth/v1/node/version'] as const
}

export function getEthV1NodeVersionQueryOptions(
  options?: Parameters<typeof client.eth.v1.node.version.get>[0],
) {
  return {
    queryKey: getEthV1NodeVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.node.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1NodeVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1NodeVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.node.version.get({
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

export function getEthV2NodeVersionQueryKey() {
  return ['eth', '/eth/v2/node/version'] as const
}

export function getEthV2NodeVersionQueryOptions(
  options?: Parameters<typeof client.eth.v2.node.version.get>[0],
) {
  return {
    queryKey: getEthV2NodeVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.node.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.node.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.node.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2NodeVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v2.node.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV2NodeVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.node.version.get({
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

export function getEthV1NodeSyncingQueryKey() {
  return ['eth', '/eth/v1/node/syncing'] as const
}

export function getEthV1NodeSyncingQueryOptions(
  options?: Parameters<typeof client.eth.v1.node.syncing.get>[0],
) {
  return {
    queryKey: getEthV1NodeSyncingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.node.syncing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1NodeSyncingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.syncing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1NodeSyncingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.node.syncing.get({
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

export function getEthV1NodeHealthQueryKey(
  options?: Parameters<typeof client.eth.v1.node.health.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/node/health', keyArgs] as const
}

export function getEthV1NodeHealthQueryOptions(
  options?: Parameters<typeof client.eth.v1.node.health.get>[0],
) {
  return {
    queryKey: getEthV1NodeHealthQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.node.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.node.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1NodeHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.node.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1NodeHealthQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.node.health.get({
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

export function getEthV1ConfigForkScheduleQueryKey() {
  return ['eth', '/eth/v1/config/fork_schedule'] as const
}

export function getEthV1ConfigForkScheduleQueryOptions(
  options?: Parameters<typeof client.eth.v1.config.fork_schedule.get>[0],
) {
  return {
    queryKey: getEthV1ConfigForkScheduleQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.config.fork_schedule.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ConfigForkScheduleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.fork_schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1ConfigForkScheduleQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.config.fork_schedule.get({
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

export function getEthV1ConfigSpecQueryKey() {
  return ['eth', '/eth/v1/config/spec'] as const
}

export function getEthV1ConfigSpecQueryOptions(
  options?: Parameters<typeof client.eth.v1.config.spec.get>[0],
) {
  return {
    queryKey: getEthV1ConfigSpecQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.config.spec.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ConfigSpecQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.spec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1ConfigSpecQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.config.spec.get({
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

export function getEthV1ConfigDepositContractQueryKey() {
  return ['eth', '/eth/v1/config/deposit_contract'] as const
}

export function getEthV1ConfigDepositContractQueryOptions(
  options?: Parameters<typeof client.eth.v1.config.deposit_contract.get>[0],
) {
  return {
    queryKey: getEthV1ConfigDepositContractQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.config.deposit_contract.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ConfigDepositContractQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eth.v1.config.deposit_contract.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1ConfigDepositContractQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.config.deposit_contract.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.attester>[0]>) {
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
        .attester(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.attester>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.proposer>[0]>,
) {
  return ['eth', '/eth/v1/validator/duties/proposer/{epoch}', toValue(params)] as const
}

export function getEthV1ValidatorDutiesProposerEpochQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.proposer>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV1ValidatorDutiesProposerEpochQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.validator.duties
        .proposer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.proposer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ValidatorDutiesProposerEpochQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV1ValidatorDutiesProposerEpochQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.validator.duties
          .proposer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV2ValidatorDutiesProposerEpochQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.validator.duties.proposer>[0]>,
) {
  return ['eth', '/eth/v2/validator/duties/proposer/{epoch}', toValue(params)] as const
}

export function getEthV2ValidatorDutiesProposerEpochQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.validator.duties.proposer>[0]>,
  options?: Parameters<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV2ValidatorDutiesProposerEpochQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.validator.duties
        .proposer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v2.validator.duties.proposer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2ValidatorDutiesProposerEpochQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV2ValidatorDutiesProposerEpochQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.validator.duties
          .proposer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.sync>[0]>) {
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
      const { data, error } = await client.eth.v1.validator.duties
        .sync(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.sync>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.ptc>[0]>) {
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
      const { data, error } = await client.eth.v1.validator.duties
        .ptc(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.duties.ptc>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v3.validator.blocks>[0]>,
  options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v3/validator/blocks/{slot}', toValue(params), keyArgs] as const
}

export function getEthV3ValidatorBlocksSlotQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v3.validator.blocks>[0]>,
  options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getEthV3ValidatorBlocksSlotQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v3.validator
        .blocks(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v3.validator.blocks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV3ValidatorBlocksSlotQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getEthV3ValidatorBlocksSlotQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v3.validator
          .blocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v4.validator.blocks>[0]>) {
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
      const { data, error } = await client.eth.v4.validator
        .blocks(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v4.validator.blocks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getEthV1ValidatorAttestationDataQueryOptions(
  options: Parameters<typeof client.eth.v1.validator.attestation_data.get>[0],
) {
  return {
    queryKey: getEthV1ValidatorAttestationDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.validator.attestation_data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ValidatorAttestationDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1ValidatorAttestationDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.validator.attestation_data.get({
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

export function getEthV1ValidatorPayloadAttestationDataQueryKey(
  options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/validator/payload_attestation_data', keyArgs] as const
}

export function getEthV1ValidatorPayloadAttestationDataQueryOptions(
  options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0],
) {
  return {
    queryKey: getEthV1ValidatorPayloadAttestationDataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.validator.payload_attestation_data.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ValidatorPayloadAttestationDataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1ValidatorPayloadAttestationDataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.validator.payload_attestation_data.get({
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

export function getEthV2ValidatorAggregateAttestationQueryKey(
  options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v2/validator/aggregate_attestation', keyArgs] as const
}

export function getEthV2ValidatorAggregateAttestationQueryOptions(
  options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0],
) {
  return {
    queryKey: getEthV2ValidatorAggregateAttestationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v2.validator.aggregate_attestation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV2ValidatorAggregateAttestationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV2ValidatorAggregateAttestationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v2.validator.aggregate_attestation.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[0]
            options?: Parameters<
              typeof client.eth.v1.validator.sync_committee_subscriptions.post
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getEthV1ValidatorSyncCommitteeContributionQueryOptions(
  options: Parameters<typeof client.eth.v1.validator.sync_committee_contribution.get>[0],
) {
  return {
    queryKey: getEthV1ValidatorSyncCommitteeContributionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.validator.sync_committee_contribution.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEthV1ValidatorSyncCommitteeContributionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getEthV1ValidatorSyncCommitteeContributionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.validator.sync_committee_contribution.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.liveness>[0]>) {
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
      const { data, error } = await client.eth.v1.validator
        .liveness(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.eth.v1.validator.liveness>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.eth.v1.validator.execution_payload_envelopes>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>[0]
  >,
) {
  return [
    'eth',
    '/eth/v1/validator/execution_payload_envelopes/{slot}/{beacon_block_root}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.eth.v1.validator.execution_payload_envelopes>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.validator
        .execution_payload_envelopes(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.eth.v1.validator.execution_payload_envelopes>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.validator
          .execution_payload_envelopes(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEthV1EventsQueryKey(options: Parameters<typeof client.eth.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/events', keyArgs] as const
}

export function getEthV1EventsQueryOptions(
  options: Parameters<typeof client.eth.v1.events.get>[0],
) {
  return {
    queryKey: getEthV1EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eth.v1.events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEthV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.events.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
          ReturnType<typeof getEthV1EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eth.v1.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEthV1EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eth.v1.events.get({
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
