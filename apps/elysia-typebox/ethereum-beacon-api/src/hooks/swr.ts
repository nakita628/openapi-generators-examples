import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEthKey() {
  return ['eth'] as const
}

export function getGetEthV1BeaconGenesisKey() {
  return ['eth', '/eth/v1/beacon/genesis'] as const
}

export function useGetEthV1BeaconGenesis<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.genesis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1BeaconGenesisKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.genesis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconGenesis<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.genesis.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1BeaconGenesisKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.genesis.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.genesis.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdRootKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/root', params] as const
}

export function useGetEthV1BeaconStatesStateIdRoot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdRootKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.states(params).root.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdRoot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdRootKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['root']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.states(params).root.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdForkKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/fork', params] as const
}

export function useGetEthV1BeaconStatesStateIdFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdForkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.states(params).fork.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdForkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['fork']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.states(params).fork.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdFinalityCheckpointsKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/finality_checkpoints', params] as const
}

export function useGetEthV1BeaconStatesStateIdFinalityCheckpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdFinalityCheckpointsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .finality_checkpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdFinalityCheckpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdFinalityCheckpointsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['finality_checkpoints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .finality_checkpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdValidatorsKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/validators', params, keyArgs] as const
}

export function useGetEthV1BeaconStatesStateIdValidators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdValidatorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdValidators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdValidatorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1BeaconStatesStateIdValidatorsKey() {
  return ['eth', '/eth/v1/beacon/states/{state_id}/validators', 'POST'] as const
}

export function usePostEthV1BeaconStatesStateIdValidators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconStatesStateIdValidatorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']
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
              ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.beacon.states>['validators']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdValidatorsValidatorIdKey(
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

export function useGetEthV1BeaconStatesStateIdValidatorsValidatorId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdValidatorsValidatorIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validators(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdValidatorsValidatorId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdValidatorsValidatorIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validators']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validators(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdValidatorBalancesKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/validator_balances', params, keyArgs] as const
}

export function useGetEthV1BeaconStatesStateIdValidatorBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdValidatorBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validator_balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdValidatorBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdValidatorBalancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validator_balances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1BeaconStatesStateIdValidatorBalancesKey() {
  return ['eth', '/eth/v1/beacon/states/{state_id}/validator_balances', 'POST'] as const
}

export function usePostEthV1BeaconStatesStateIdValidatorBalances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconStatesStateIdValidatorBalancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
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
              ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.beacon.states>['validator_balances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validator_balances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEthV1BeaconStatesStateIdValidatorIdentitiesKey() {
  return ['eth', '/eth/v1/beacon/states/{state_id}/validator_identities', 'POST'] as const
}

export function usePostEthV1BeaconStatesStateIdValidatorIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconStatesStateIdValidatorIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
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
              ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.beacon.states>['validator_identities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .validator_identities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEthV1BeaconStatesStateIdBuildersKey() {
  return ['eth', '/eth/v1/beacon/states/{state_id}/builders', 'POST'] as const
}

export function usePostEthV1BeaconStatesStateIdBuilders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconStatesStateIdBuildersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.beacon.states>['builders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .builders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdCommitteesKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/committees', params, keyArgs] as const
}

export function useGetEthV1BeaconStatesStateIdCommittees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdCommitteesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .committees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdCommittees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdCommitteesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['committees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .committees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdSyncCommitteesKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/sync_committees', params, keyArgs] as const
}

export function useGetEthV1BeaconStatesStateIdSyncCommittees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdSyncCommitteesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .sync_committees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdSyncCommittees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdSyncCommitteesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['sync_committees']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .sync_committees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdPtcKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/ptc', params, keyArgs] as const
}

export function useGetEthV1BeaconStatesStateIdPtc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdPtcKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.states(params).ptc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdPtc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdPtcKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['ptc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.states(params).ptc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdRandaoKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/states/{state_id}/randao', params, keyArgs] as const
}

export function useGetEthV1BeaconStatesStateIdRandao<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdRandaoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.states(params).randao.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdRandao<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdRandaoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['randao']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.states(params).randao.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdPendingConsolidationsKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/pending_consolidations', params] as const
}

export function useGetEthV1BeaconStatesStateIdPendingConsolidations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdPendingConsolidationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .pending_consolidations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdPendingConsolidations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdPendingConsolidationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['pending_consolidations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .pending_consolidations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdPendingDepositsKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/pending_deposits', params] as const
}

export function useGetEthV1BeaconStatesStateIdPendingDeposits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdPendingDepositsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .pending_deposits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdPendingDeposits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdPendingDepositsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['pending_deposits']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .pending_deposits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdPendingPartialWithdrawalsKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/pending_partial_withdrawals', params] as const
}

export function useGetEthV1BeaconStatesStateIdPendingPartialWithdrawals<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdPendingPartialWithdrawalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .pending_partial_withdrawals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdPendingPartialWithdrawals<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdPendingPartialWithdrawalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['pending_partial_withdrawals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .pending_partial_withdrawals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdProposerLookaheadKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/proposer_lookahead', params] as const
}

export function useGetEthV1BeaconStatesStateIdProposerLookahead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdProposerLookaheadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .proposer_lookahead.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdProposerLookahead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdProposerLookaheadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['proposer_lookahead']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .proposer_lookahead.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdBuilderPendingWithdrawalsKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/builder_pending_withdrawals', params] as const
}

export function useGetEthV1BeaconStatesStateIdBuilderPendingWithdrawals<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdBuilderPendingWithdrawalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .builder_pending_withdrawals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdBuilderPendingWithdrawals<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdBuilderPendingWithdrawalsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_withdrawals']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .builder_pending_withdrawals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconStatesStateIdBuilderPendingPaymentsKey(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
) {
  return ['eth', '/eth/v1/beacon/states/{state_id}/builder_pending_payments', params] as const
}

export function useGetEthV1BeaconStatesStateIdBuilderPendingPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdBuilderPendingPaymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .builder_pending_payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconStatesStateIdBuilderPendingPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconStatesStateIdBuilderPendingPaymentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.eth.v1.beacon.states>['builder_pending_payments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .states(params)
          .builder_pending_payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconHeadersKey(
  options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/headers', keyArgs] as const
}

export function useGetEthV1BeaconHeaders<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconHeadersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconHeaders<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.headers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconHeadersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.headers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconHeadersBlockIdKey(
  params: Parameters<typeof client.eth.v1.beacon.headers>[0],
) {
  return ['eth', '/eth/v1/beacon/headers/{block_id}', params] as const
}

export function useGetEthV1BeaconHeadersBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.headers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.headers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconHeadersBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.headers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconHeadersBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.headers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.headers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconHeadersBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.headers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.headers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV2BeaconBlindedBlocksKey() {
  return ['eth', '/eth/v2/beacon/blinded_blocks', 'POST'] as const
}

export function usePostEthV2BeaconBlindedBlocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.blinded_blocks.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.blinded_blocks.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[0]
      options: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV2BeaconBlindedBlocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.beacon.blinded_blocks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[0]
        options: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[0]
            options: Parameters<typeof client.eth.v2.beacon.blinded_blocks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v2.beacon.blinded_blocks.post(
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

export function getPostEthV2BeaconBlocksKey() {
  return ['eth', '/eth/v2/beacon/blocks', 'POST'] as const
}

export function usePostEthV2BeaconBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.beacon.blocks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v2.beacon.blocks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v2.beacon.blocks.post>[0]
      options: Parameters<typeof client.eth.v2.beacon.blocks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV2BeaconBlocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.beacon.blocks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v2.beacon.blocks.post>[0]
        options: Parameters<typeof client.eth.v2.beacon.blocks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v2.beacon.blocks.post>[0]
            options: Parameters<typeof client.eth.v2.beacon.blocks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v2.beacon.blocks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEthV1BeaconExecutionPayloadBidsKey() {
  return ['eth', '/eth/v1/beacon/execution_payload_bids', 'POST'] as const
}

export function usePostEthV1BeaconExecutionPayloadBids<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_bids.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_bids.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[0]
      options: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconExecutionPayloadBidsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_bids.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[0]
        options: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[0]
            options: Parameters<typeof client.eth.v1.beacon.execution_payload_bids.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.execution_payload_bids.post(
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

export function getPostEthV1BeaconExecutionPayloadEnvelopesKey() {
  return ['eth', '/eth/v1/beacon/execution_payload_envelopes', 'POST'] as const
}

export function usePostEthV1BeaconExecutionPayloadEnvelopes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[0]
      options: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconExecutionPayloadEnvelopesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[0]
        options: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[0]
            options: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.execution_payload_envelopes.post(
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

export function getGetEthV1BeaconExecutionPayloadEnvelopesBlockIdKey(
  params: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0],
) {
  return ['eth', '/eth/v1/beacon/execution_payload_envelopes/{block_id}', params] as const
}

export function useGetEthV1BeaconExecutionPayloadEnvelopesBlockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconExecutionPayloadEnvelopesBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .execution_payload_envelopes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconExecutionPayloadEnvelopesBlockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.execution_payload_envelopes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconExecutionPayloadEnvelopesBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.beacon.execution_payload_envelopes>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon
          .execution_payload_envelopes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconProposerPreferencesKey(
  options?: Parameters<typeof client.eth.v1.beacon.proposer_preferences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/proposer_preferences', keyArgs] as const
}

export function useGetEthV1BeaconProposerPreferences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.proposer_preferences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconProposerPreferencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.proposer_preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconProposerPreferences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.proposer_preferences.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconProposerPreferencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.proposer_preferences.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.proposer_preferences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV2BeaconBlocksBlockIdKey(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
) {
  return ['eth', '/eth/v2/beacon/blocks/{block_id}', params] as const
}

export function useGetEthV2BeaconBlocksBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2BeaconBlocksBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.beacon.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2BeaconBlocksBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2BeaconBlocksBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.beacon.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconBlocksBlockIdRootKey(
  params: Parameters<typeof client.eth.v1.beacon.blocks>[0],
) {
  return ['eth', '/eth/v1/beacon/blocks/{block_id}/root', params] as const
}

export function useGetEthV1BeaconBlocksBlockIdRoot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconBlocksBlockIdRootKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.blocks(params).root.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconBlocksBlockIdRoot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconBlocksBlockIdRootKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blocks>['root']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.blocks(params).root.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV2BeaconBlocksBlockIdAttestationsKey(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
) {
  return ['eth', '/eth/v2/beacon/blocks/{block_id}/attestations', params] as const
}

export function useGetEthV2BeaconBlocksBlockIdAttestations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2BeaconBlocksBlockIdAttestationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.beacon
          .blocks(params)
          .attestations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2BeaconBlocksBlockIdAttestations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.beacon.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2BeaconBlocksBlockIdAttestationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.beacon.blocks>['attestations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.beacon
          .blocks(params)
          .attestations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconBlobsBlockIdKey(
  params: Parameters<typeof client.eth.v1.beacon.blobs>[0],
  options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/blobs/{block_id}', params, keyArgs] as const
}

export function useGetEthV1BeaconBlobsBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconBlobsBlockIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.blobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconBlobsBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconBlobsBlockIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.blobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1DebugBeaconDataColumnSidecarsBlockIdKey(
  params: Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0],
  options?: Parameters<
    ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/debug/beacon/data_column_sidecars/{block_id}', params, keyArgs] as const
}

export function useGetEthV1DebugBeaconDataColumnSidecarsBlockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1DebugBeaconDataColumnSidecarsBlockIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.debug.beacon
          .data_column_sidecars(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1DebugBeaconDataColumnSidecarsBlockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.debug.beacon.data_column_sidecars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1DebugBeaconDataColumnSidecarsBlockIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.eth.v1.debug.beacon.data_column_sidecars>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.debug.beacon
          .data_column_sidecars(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1BeaconRewardsSyncCommitteeBlockIdKey() {
  return ['eth', '/eth/v1/beacon/rewards/sync_committee/{block_id}', 'POST'] as const
}

export function usePostEthV1BeaconRewardsSyncCommitteeBlockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.sync_committee>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconRewardsSyncCommitteeBlockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']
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
              ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.beacon.rewards.sync_committee>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.rewards
          .sync_committee(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1BeaconRewardsBlocksBlockIdKey(
  params: Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0],
) {
  return ['eth', '/eth/v1/beacon/rewards/blocks/{block_id}', params] as const
}

export function useGetEthV1BeaconRewardsBlocksBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconRewardsBlocksBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.rewards.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconRewardsBlocksBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconRewardsBlocksBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.rewards.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1BeaconRewardsAttestationsEpochKey() {
  return ['eth', '/eth/v1/beacon/rewards/attestations/{epoch}', 'POST'] as const
}

export function usePostEthV1BeaconRewardsAttestationsEpoch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.rewards.attestations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconRewardsAttestationsEpochKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']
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
              ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.beacon.rewards.attestations>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.rewards
          .attestations(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1BeaconBlindedBlocksBlockIdKey(
  params: Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0],
) {
  return ['eth', '/eth/v1/beacon/blinded_blocks/{block_id}', params] as const
}

export function useGetEthV1BeaconBlindedBlocksBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconBlindedBlocksBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.blinded_blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconBlindedBlocksBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.blinded_blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconBlindedBlocksBlockIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.blinded_blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.blinded_blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconLightClientBootstrapBlockRootKey(
  params: Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0],
) {
  return ['eth', '/eth/v1/beacon/light_client/bootstrap/{block_root}', params] as const
}

export function useGetEthV1BeaconLightClientBootstrapBlockRoot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconLightClientBootstrapBlockRootKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.light_client
          .bootstrap(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconLightClientBootstrapBlockRoot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.beacon.light_client.bootstrap>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconLightClientBootstrapBlockRootKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.beacon.light_client.bootstrap>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.light_client
          .bootstrap(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconLightClientUpdatesKey(
  options: Parameters<typeof client.eth.v1.beacon.light_client.updates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/light_client/updates', keyArgs] as const
}

export function useGetEthV1BeaconLightClientUpdates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.beacon.light_client.updates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconLightClientUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.light_client.updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconLightClientUpdates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.beacon.light_client.updates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconLightClientUpdatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.updates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.light_client.updates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconLightClientFinalityUpdateKey() {
  return ['eth', '/eth/v1/beacon/light_client/finality_update'] as const
}

export function useGetEthV1BeaconLightClientFinalityUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.light_client.finality_update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconLightClientFinalityUpdateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.light_client.finality_update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconLightClientFinalityUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.light_client.finality_update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconLightClientFinalityUpdateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.finality_update.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.light_client.finality_update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1BeaconLightClientOptimisticUpdateKey() {
  return ['eth', '/eth/v1/beacon/light_client/optimistic_update'] as const
}

export function useGetEthV1BeaconLightClientOptimisticUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.light_client.optimistic_update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconLightClientOptimisticUpdateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.light_client.optimistic_update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconLightClientOptimisticUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.light_client.optimistic_update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconLightClientOptimisticUpdateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.light_client.optimistic_update.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.light_client.optimistic_update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV2BeaconPoolAttestationsKey(
  options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v2/beacon/pool/attestations', keyArgs] as const
}

export function useGetEthV2BeaconPoolAttestations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2BeaconPoolAttestationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.beacon.pool.attestations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2BeaconPoolAttestations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.beacon.pool.attestations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2BeaconPoolAttestationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.beacon.pool.attestations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV2BeaconPoolAttestationsKey() {
  return ['eth', '/eth/v2/beacon/pool/attestations', 'POST'] as const
}

export function usePostEthV2BeaconPoolAttestations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[0]
      options: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV2BeaconPoolAttestationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attestations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[0]
        options: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[0]
            options: Parameters<typeof client.eth.v2.beacon.pool.attestations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v2.beacon.pool.attestations.post(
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

export function getGetEthV1BeaconPoolPayloadAttestationsKey(
  options?: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/beacon/pool/payload_attestations', keyArgs] as const
}

export function useGetEthV1BeaconPoolPayloadAttestations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconPoolPayloadAttestationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.pool.payload_attestations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconPoolPayloadAttestations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconPoolPayloadAttestationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.pool.payload_attestations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1BeaconPoolPayloadAttestationsKey() {
  return ['eth', '/eth/v1/beacon/pool/payload_attestations', 'POST'] as const
}

export function usePostEthV1BeaconPoolPayloadAttestations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[0]
      options: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconPoolPayloadAttestationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.payload_attestations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[0]
        options: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[0]
            options: Parameters<typeof client.eth.v1.beacon.pool.payload_attestations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.pool.payload_attestations.post(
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

export function getGetEthV2BeaconPoolAttesterSlashingsKey() {
  return ['eth', '/eth/v2/beacon/pool/attester_slashings'] as const
}

export function useGetEthV2BeaconPoolAttesterSlashings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2BeaconPoolAttesterSlashingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v2.beacon.pool.attester_slashings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2BeaconPoolAttesterSlashings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2BeaconPoolAttesterSlashingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v2.beacon.pool.attester_slashings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV2BeaconPoolAttesterSlashingsKey() {
  return ['eth', '/eth/v2/beacon/pool/attester_slashings', 'POST'] as const
}

export function usePostEthV2BeaconPoolAttesterSlashings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[0]
      options: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV2BeaconPoolAttesterSlashingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.beacon.pool.attester_slashings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[0]
        options: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[0]
            options: Parameters<typeof client.eth.v2.beacon.pool.attester_slashings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v2.beacon.pool.attester_slashings.post(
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

export function getGetEthV1BeaconPoolProposerSlashingsKey() {
  return ['eth', '/eth/v1/beacon/pool/proposer_slashings'] as const
}

export function useGetEthV1BeaconPoolProposerSlashings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconPoolProposerSlashingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.pool.proposer_slashings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconPoolProposerSlashings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconPoolProposerSlashingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.pool.proposer_slashings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1BeaconPoolProposerSlashingsKey() {
  return ['eth', '/eth/v1/beacon/pool/proposer_slashings', 'POST'] as const
}

export function usePostEthV1BeaconPoolProposerSlashings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[0]
      options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconPoolProposerSlashingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.proposer_slashings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[0]
        options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[0]
            options?: Parameters<typeof client.eth.v1.beacon.pool.proposer_slashings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.pool.proposer_slashings.post(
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

export function getPostEthV1BeaconPoolSyncCommitteesKey() {
  return ['eth', '/eth/v1/beacon/pool/sync_committees', 'POST'] as const
}

export function usePostEthV1BeaconPoolSyncCommittees<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.sync_committees.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.sync_committees.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[0]
      options?: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconPoolSyncCommitteesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.sync_committees.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[0]
        options?: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[0]
            options?: Parameters<typeof client.eth.v1.beacon.pool.sync_committees.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.pool.sync_committees.post(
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

export function getGetEthV1BeaconPoolVoluntaryExitsKey() {
  return ['eth', '/eth/v1/beacon/pool/voluntary_exits'] as const
}

export function useGetEthV1BeaconPoolVoluntaryExits<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconPoolVoluntaryExitsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.pool.voluntary_exits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconPoolVoluntaryExits<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconPoolVoluntaryExitsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.beacon.pool.voluntary_exits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1BeaconPoolVoluntaryExitsKey() {
  return ['eth', '/eth/v1/beacon/pool/voluntary_exits', 'POST'] as const
}

export function usePostEthV1BeaconPoolVoluntaryExits<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[0]
      options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconPoolVoluntaryExitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.voluntary_exits.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[0]
        options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[0]
            options?: Parameters<typeof client.eth.v1.beacon.pool.voluntary_exits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.pool.voluntary_exits.post(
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

export function getGetEthV1BeaconPoolBlsToExecutionChangesKey() {
  return ['eth', '/eth/v1/beacon/pool/bls_to_execution_changes'] as const
}

export function useGetEthV1BeaconPoolBlsToExecutionChanges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconPoolBlsToExecutionChangesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.pool.bls_to_execution_changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1BeaconPoolBlsToExecutionChanges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1BeaconPoolBlsToExecutionChangesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.beacon.pool.bls_to_execution_changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1BeaconPoolBlsToExecutionChangesKey() {
  return ['eth', '/eth/v1/beacon/pool/bls_to_execution_changes', 'POST'] as const
}

export function usePostEthV1BeaconPoolBlsToExecutionChanges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[0]
      options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1BeaconPoolBlsToExecutionChangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[0]
        options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[0]
            options?: Parameters<typeof client.eth.v1.beacon.pool.bls_to_execution_changes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.beacon.pool.bls_to_execution_changes.post(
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

export function getGetEthV2DebugBeaconStatesStateIdKey(
  params: Parameters<typeof client.eth.v2.debug.beacon.states>[0],
) {
  return ['eth', '/eth/v2/debug/beacon/states/{state_id}', params] as const
}

export function useGetEthV2DebugBeaconStatesStateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.debug.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2DebugBeaconStatesStateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.debug.beacon.states(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2DebugBeaconStatesStateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.debug.beacon.states>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2DebugBeaconStatesStateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.debug.beacon.states>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.debug.beacon.states(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV2DebugBeaconHeadsKey() {
  return ['eth', '/eth/v2/debug/beacon/heads'] as const
}

export function useGetEthV2DebugBeaconHeads<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.debug.beacon.heads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2DebugBeaconHeadsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.debug.beacon.heads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2DebugBeaconHeads<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.debug.beacon.heads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2DebugBeaconHeadsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.debug.beacon.heads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.debug.beacon.heads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1DebugForkChoiceKey() {
  return ['eth', '/eth/v1/debug/fork_choice'] as const
}

export function useGetEthV1DebugForkChoice<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.debug.fork_choice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1DebugForkChoiceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.debug.fork_choice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1DebugForkChoice<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.debug.fork_choice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1DebugForkChoiceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.debug.fork_choice.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.debug.fork_choice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV2DebugForkChoiceKey() {
  return ['eth', '/eth/v2/debug/fork_choice'] as const
}

export function useGetEthV2DebugForkChoice<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.debug.fork_choice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2DebugForkChoiceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.debug.fork_choice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2DebugForkChoice<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.debug.fork_choice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2DebugForkChoiceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.debug.fork_choice.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.debug.fork_choice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1NodeIdentityKey() {
  return ['eth', '/eth/v1/node/identity'] as const
}

export function useGetEthV1NodeIdentity<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.identity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1NodeIdentityKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.identity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1NodeIdentity<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.identity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1NodeIdentityKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.identity.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.identity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1NodePeersKey(
  options?: Parameters<typeof client.eth.v1.node.peers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/node/peers', keyArgs] as const
}

export function useGetEthV1NodePeers<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.peers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1NodePeersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.peers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1NodePeers<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.peers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1NodePeersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.peers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.peers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1NodePeersPeerIdKey(
  params: Parameters<typeof client.eth.v1.node.peers>[0],
) {
  return ['eth', '/eth/v1/node/peers/{peer_id}', params] as const
}

export function useGetEthV1NodePeersPeerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.node.peers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.node.peers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1NodePeersPeerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.peers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1NodePeersPeerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.node.peers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.node.peers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1NodePeersPeerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.node.peers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.peers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1NodePeerCountKey() {
  return ['eth', '/eth/v1/node/peer_count'] as const
}

export function useGetEthV1NodePeerCount<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.peer_count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1NodePeerCountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.peer_count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1NodePeerCount<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.peer_count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1NodePeerCountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.node.peer_count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.peer_count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1NodeVersionKey() {
  return ['eth', '/eth/v1/node/version'] as const
}

export function useGetEthV1NodeVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1NodeVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1NodeVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1NodeVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV2NodeVersionKey() {
  return ['eth', '/eth/v2/node/version'] as const
}

export function useGetEthV2NodeVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.node.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV2NodeVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.node.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2NodeVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v2.node.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV2NodeVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v2.node.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.node.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1NodeSyncingKey() {
  return ['eth', '/eth/v1/node/syncing'] as const
}

export function useGetEthV1NodeSyncing<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.syncing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1NodeSyncingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.syncing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1NodeSyncing<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.syncing.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1NodeSyncingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.syncing.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.syncing.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1NodeHealthKey(
  options?: Parameters<typeof client.eth.v1.node.health.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/node/health', keyArgs] as const
}

export function useGetEthV1NodeHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1NodeHealthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1NodeHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.node.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1NodeHealthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.node.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.node.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1ConfigForkScheduleKey() {
  return ['eth', '/eth/v1/config/fork_schedule'] as const
}

export function useGetEthV1ConfigForkSchedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.config.fork_schedule.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ConfigForkScheduleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.config.fork_schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ConfigForkSchedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.config.fork_schedule.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ConfigForkScheduleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.config.fork_schedule.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.config.fork_schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1ConfigSpecKey() {
  return ['eth', '/eth/v1/config/spec'] as const
}

export function useGetEthV1ConfigSpec<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.config.spec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1ConfigSpecKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.config.spec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ConfigSpec<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.config.spec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1ConfigSpecKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.config.spec.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.config.spec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1ConfigDepositContractKey() {
  return ['eth', '/eth/v1/config/deposit_contract'] as const
}

export function useGetEthV1ConfigDepositContract<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.config.deposit_contract.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ConfigDepositContractKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.config.deposit_contract.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ConfigDepositContract<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.config.deposit_contract.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ConfigDepositContractKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.config.deposit_contract.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.config.deposit_contract.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorDutiesAttesterEpochKey() {
  return ['eth', '/eth/v1/validator/duties/attester/{epoch}', 'POST'] as const
}

export function usePostEthV1ValidatorDutiesAttesterEpoch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.attester>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorDutiesAttesterEpochKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.attester>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator.duties.attester>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.duties
          .attester(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorDutiesProposerEpochKey(
  params: Parameters<typeof client.eth.v1.validator.duties.proposer>[0],
) {
  return ['eth', '/eth/v1/validator/duties/proposer/{epoch}', params] as const
}

export function useGetEthV1ValidatorDutiesProposerEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.proposer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorDutiesProposerEpochKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator.duties
          .proposer(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorDutiesProposerEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.proposer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorDutiesProposerEpochKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.proposer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator.duties
          .proposer(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV2ValidatorDutiesProposerEpochKey(
  params: Parameters<typeof client.eth.v2.validator.duties.proposer>[0],
) {
  return ['eth', '/eth/v2/validator/duties/proposer/{epoch}', params] as const
}

export function useGetEthV2ValidatorDutiesProposerEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.validator.duties.proposer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2ValidatorDutiesProposerEpochKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.validator.duties
          .proposer(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2ValidatorDutiesProposerEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v2.validator.duties.proposer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2ValidatorDutiesProposerEpochKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v2.validator.duties.proposer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v2.validator.duties
          .proposer(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorDutiesSyncEpochKey() {
  return ['eth', '/eth/v1/validator/duties/sync/{epoch}', 'POST'] as const
}

export function usePostEthV1ValidatorDutiesSyncEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.sync>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorDutiesSyncEpochKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[0]
            options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.sync>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.duties
          .sync(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEthV1ValidatorDutiesPtcEpochKey() {
  return ['eth', '/eth/v1/validator/duties/ptc/{epoch}', 'POST'] as const
}

export function usePostEthV1ValidatorDutiesPtcEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.duties.ptc>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorDutiesPtcEpochKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[0]
            options?: Parameters<ReturnType<typeof client.eth.v1.validator.duties.ptc>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.duties
          .ptc(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV3ValidatorBlocksSlotKey(
  params: Parameters<typeof client.eth.v3.validator.blocks>[0],
  options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v3/validator/blocks/{slot}', params, keyArgs] as const
}

export function useGetEthV3ValidatorBlocksSlot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v3.validator.blocks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV3ValidatorBlocksSlotKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v3.validator.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV3ValidatorBlocksSlot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v3.validator.blocks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.eth.v3.validator.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV3ValidatorBlocksSlotKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v3.validator.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v3.validator.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV4ValidatorBlocksSlotKey() {
  return ['eth', '/eth/v4/validator/blocks/{slot}', 'POST'] as const
}

export function usePostEthV4ValidatorBlocksSlot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v4.validator.blocks>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v4.validator.blocks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v4.validator.blocks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[0]
        options: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV4ValidatorBlocksSlotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v4.validator.blocks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[0]
        options: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[0]
            options: Parameters<ReturnType<typeof client.eth.v4.validator.blocks>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v4.validator
          .blocks(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorAttestationDataKey(
  options: Parameters<typeof client.eth.v1.validator.attestation_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/validator/attestation_data', keyArgs] as const
}

export function useGetEthV1ValidatorAttestationData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.validator.attestation_data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorAttestationDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator.attestation_data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorAttestationData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.validator.attestation_data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorAttestationDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.attestation_data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator.attestation_data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1ValidatorPayloadAttestationDataKey(
  options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/validator/payload_attestation_data', keyArgs] as const
}

export function useGetEthV1ValidatorPayloadAttestationData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPayloadAttestationDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.validator.payload_attestation_data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPayloadAttestationData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.validator.payload_attestation_data.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPayloadAttestationDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.payload_attestation_data.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.validator.payload_attestation_data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV2ValidatorAggregateAttestationKey(
  options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v2/validator/aggregate_attestation', keyArgs] as const
}

export function useGetEthV2ValidatorAggregateAttestation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2ValidatorAggregateAttestationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v2.validator.aggregate_attestation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV2ValidatorAggregateAttestation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v2.validator.aggregate_attestation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV2ValidatorAggregateAttestationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_attestation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v2.validator.aggregate_attestation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV2ValidatorAggregateAndProofsKey() {
  return ['eth', '/eth/v2/validator/aggregate_and_proofs', 'POST'] as const
}

export function usePostEthV2ValidatorAggregateAndProofs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_and_proofs.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_and_proofs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[0]
      options: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV2ValidatorAggregateAndProofsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v2.validator.aggregate_and_proofs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[0]
        options: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[0]
            options: Parameters<typeof client.eth.v2.validator.aggregate_and_proofs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v2.validator.aggregate_and_proofs.post(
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

export function getPostEthV1ValidatorBeaconCommitteeSubscriptionsKey() {
  return ['eth', '/eth/v1/validator/beacon_committee_subscriptions', 'POST'] as const
}

export function usePostEthV1ValidatorBeaconCommitteeSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorBeaconCommitteeSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>[0]
        options?: Parameters<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.beacon_committee_subscriptions.post>[0]
            options?: Parameters<
              typeof client.eth.v1.validator.beacon_committee_subscriptions.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.beacon_committee_subscriptions.post(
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

export function getPostEthV1ValidatorSyncCommitteeSubscriptionsKey() {
  return ['eth', '/eth/v1/validator/sync_committee_subscriptions', 'POST'] as const
}

export function usePostEthV1ValidatorSyncCommitteeSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_subscriptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorSyncCommitteeSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[0]
        options?: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.sync_committee_subscriptions.post>[0]
            options?: Parameters<
              typeof client.eth.v1.validator.sync_committee_subscriptions.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.sync_committee_subscriptions.post(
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

export function getPostEthV1ValidatorBeaconCommitteeSelectionsKey() {
  return ['eth', '/eth/v1/validator/beacon_committee_selections', 'POST'] as const
}

export function usePostEthV1ValidatorBeaconCommitteeSelections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_selections.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_selections.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorBeaconCommitteeSelectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.beacon_committee_selections.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[0]
        options?: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[0]
            options?: Parameters<typeof client.eth.v1.validator.beacon_committee_selections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.beacon_committee_selections.post(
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

export function getGetEthV1ValidatorSyncCommitteeContributionKey(
  options: Parameters<typeof client.eth.v1.validator.sync_committee_contribution.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/validator/sync_committee_contribution', keyArgs] as const
}

export function useGetEthV1ValidatorSyncCommitteeContribution<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.validator.sync_committee_contribution.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorSyncCommitteeContributionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.validator.sync_committee_contribution.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorSyncCommitteeContribution<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.validator.sync_committee_contribution.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorSyncCommitteeContributionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_contribution.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.eth.v1.validator.sync_committee_contribution.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorSyncCommitteeSelectionsKey() {
  return ['eth', '/eth/v1/validator/sync_committee_selections', 'POST'] as const
}

export function usePostEthV1ValidatorSyncCommitteeSelections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_selections.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_selections.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorSyncCommitteeSelectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.sync_committee_selections.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[0]
        options?: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[0]
            options?: Parameters<typeof client.eth.v1.validator.sync_committee_selections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.sync_committee_selections.post(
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

export function getPostEthV1ValidatorContributionAndProofsKey() {
  return ['eth', '/eth/v1/validator/contribution_and_proofs', 'POST'] as const
}

export function usePostEthV1ValidatorContributionAndProofs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.contribution_and_proofs.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.contribution_and_proofs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorContributionAndProofsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.contribution_and_proofs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[0]
        options?: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[0]
            options?: Parameters<typeof client.eth.v1.validator.contribution_and_proofs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.contribution_and_proofs.post(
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

export function getPostEthV1ValidatorPrepareBeaconProposerKey() {
  return ['eth', '/eth/v1/validator/prepare_beacon_proposer', 'POST'] as const
}

export function usePostEthV1ValidatorPrepareBeaconProposer<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.prepare_beacon_proposer.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.prepare_beacon_proposer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPrepareBeaconProposerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.prepare_beacon_proposer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[0]
        options?: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[0]
            options?: Parameters<typeof client.eth.v1.validator.prepare_beacon_proposer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.prepare_beacon_proposer.post(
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

export function getPostEthV1ValidatorRegisterValidatorKey() {
  return ['eth', '/eth/v1/validator/register_validator', 'POST'] as const
}

export function usePostEthV1ValidatorRegisterValidator<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.register_validator.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.register_validator.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.register_validator.post>[0]
      options?: Parameters<typeof client.eth.v1.validator.register_validator.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorRegisterValidatorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.register_validator.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.register_validator.post>[0]
        options?: Parameters<typeof client.eth.v1.validator.register_validator.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.register_validator.post>[0]
            options?: Parameters<typeof client.eth.v1.validator.register_validator.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.register_validator.post(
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

export function getPostEthV1ValidatorProposerPreferencesKey() {
  return ['eth', '/eth/v1/validator/proposer_preferences', 'POST'] as const
}

export function usePostEthV1ValidatorProposerPreferences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.proposer_preferences.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.proposer_preferences.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[0]
      options: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorProposerPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.proposer_preferences.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[0]
        options: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[0]
            options: Parameters<typeof client.eth.v1.validator.proposer_preferences.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.proposer_preferences.post(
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

export function getPostEthV1ValidatorBuilderPreferencesKey() {
  return ['eth', '/eth/v1/validator/builder_preferences', 'POST'] as const
}

export function usePostEthV1ValidatorBuilderPreferences<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eth.v1.validator.builder_preferences.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.eth.v1.validator.builder_preferences.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[0]
      options: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorBuilderPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.eth.v1.validator.builder_preferences.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[0]
        options: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[0]
            options: Parameters<typeof client.eth.v1.validator.builder_preferences.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator.builder_preferences.post(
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

export function getPostEthV1ValidatorLivenessEpochKey() {
  return ['eth', '/eth/v1/validator/liveness/{epoch}', 'POST'] as const
}

export function usePostEthV1ValidatorLivenessEpoch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.liveness>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator.liveness>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.liveness>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorLivenessEpochKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator.liveness>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[0]
            options?: Parameters<ReturnType<typeof client.eth.v1.validator.liveness>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.validator
          .liveness(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootKey(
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

export function useGetEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator
          .execution_payload_envelopes(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.eth.v1.validator.execution_payload_envelopes>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRootKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator
          .execution_payload_envelopes(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEthV1EventsKey(options: Parameters<typeof client.eth.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eth', '/eth/v1/events', keyArgs] as const
}

export function useGetEthV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.events.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.events.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eth.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
