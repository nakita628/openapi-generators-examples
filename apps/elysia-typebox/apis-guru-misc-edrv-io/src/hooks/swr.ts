import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1ChargestationsKey(
  options?: Parameters<typeof client.v1.chargestations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/chargestations', keyArgs] as const
}

export function useGetV1Chargestations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chargestations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.chargestations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.chargestations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChargestationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.chargestations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.chargestations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Chargestations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chargestations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.chargestations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.chargestations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChargestationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.chargestations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.chargestations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ChargestationsKey() {
  return ['v1', '/v1/chargestations', 'POST'] as const
}

export function usePostV1Chargestations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chargestations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.chargestations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.chargestations.post>[0]
      options?: Parameters<typeof client.v1.chargestations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ChargestationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.chargestations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.chargestations.post>[0]
        options?: Parameters<typeof client.v1.chargestations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.chargestations.post>[0]
            options?: Parameters<typeof client.v1.chargestations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chargestations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ChargestationsIdKey(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: Parameters<ReturnType<typeof client.v1.chargestations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/chargestations/{id}', params, keyArgs] as const
}

export function useGetV1ChargestationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.chargestations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChargestationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.chargestations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ChargestationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.chargestations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChargestationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.chargestations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ChargestationsIdKey() {
  return ['v1', '/v1/chargestations/{id}', 'DELETE'] as const
}

export function useDeleteV1ChargestationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ChargestationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.chargestations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chargestations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ChargestationsIdKey() {
  return ['v1', '/v1/chargestations/{id}', 'PATCH'] as const
}

export function usePatchV1ChargestationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ChargestationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.chargestations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chargestations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ChargestationsIdConnectorsKey(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: Parameters<ReturnType<typeof client.v1.chargestations>['connectors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/chargestations/{id}/connectors', params, keyArgs] as const
}

export function useGetV1ChargestationsIdConnectors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.chargestations>['connectors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChargestationsIdConnectorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.chargestations(params).connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ChargestationsIdConnectors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.chargestations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.chargestations>['connectors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ChargestationsIdConnectorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.chargestations>['connectors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.chargestations(params).connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CommandsKey(options?: Parameters<typeof client.v1.commands.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/commands', keyArgs] as const
}

export function useGetV1Commands<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.commands.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CommandsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.commands.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Commands<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.commands.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CommandsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.commands.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.commands.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CommandsCancelreservationKey() {
  return ['v1', '/v1/commands/cancelreservation', 'POST'] as const
}

export function usePostV1CommandsCancelreservation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.cancelreservation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.cancelreservation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.cancelreservation.post>[0]
      options?: Parameters<typeof client.v1.commands.cancelreservation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsCancelreservationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.cancelreservation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.cancelreservation.post>[0]
        options?: Parameters<typeof client.v1.commands.cancelreservation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.cancelreservation.post>[0]
            options?: Parameters<typeof client.v1.commands.cancelreservation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.cancelreservation.post(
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

export function getPostV1CommandsChargingscheduleKey() {
  return ['v1', '/v1/commands/chargingschedule', 'POST'] as const
}

export function usePostV1CommandsChargingschedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.chargingschedule.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.chargingschedule.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.chargingschedule.post>[0]
      options?: Parameters<typeof client.v1.commands.chargingschedule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsChargingscheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.chargingschedule.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.chargingschedule.post>[0]
        options?: Parameters<typeof client.v1.commands.chargingschedule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.chargingschedule.post>[0]
            options?: Parameters<typeof client.v1.commands.chargingschedule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.chargingschedule.post(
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

export function getDeleteV1CommandsChargingscheduleKey() {
  return ['v1', '/v1/commands/chargingschedule', 'DELETE'] as const
}

export function useDeleteV1CommandsChargingschedule<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.chargingschedule.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.chargingschedule.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.chargingschedule.delete>[0]
      options?: Parameters<typeof client.v1.commands.chargingschedule.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CommandsChargingscheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.chargingschedule.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.chargingschedule.delete>[0]
        options?: Parameters<typeof client.v1.commands.chargingschedule.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.chargingschedule.delete>[0]
            options?: Parameters<typeof client.v1.commands.chargingschedule.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.chargingschedule.delete(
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

export function getPostV1CommandsRemotestartKey() {
  return ['v1', '/v1/commands/remotestart', 'POST'] as const
}

export function usePostV1CommandsRemotestart<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.remotestart.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.remotestart.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.remotestart.post>[0]
      options?: Parameters<typeof client.v1.commands.remotestart.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsRemotestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.remotestart.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.remotestart.post>[0]
        options?: Parameters<typeof client.v1.commands.remotestart.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.remotestart.post>[0]
            options?: Parameters<typeof client.v1.commands.remotestart.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.remotestart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsRemotestopKey() {
  return ['v1', '/v1/commands/remotestop', 'POST'] as const
}

export function usePostV1CommandsRemotestop<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.remotestop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.remotestop.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.remotestop.post>[0]
      options?: Parameters<typeof client.v1.commands.remotestop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsRemotestopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.remotestop.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.remotestop.post>[0]
        options?: Parameters<typeof client.v1.commands.remotestop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.remotestop.post>[0]
            options?: Parameters<typeof client.v1.commands.remotestop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.remotestop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsReserveKey() {
  return ['v1', '/v1/commands/reserve', 'POST'] as const
}

export function usePostV1CommandsReserve<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.reserve.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.reserve.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.reserve.post>[0]
      options?: Parameters<typeof client.v1.commands.reserve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsReserveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.commands.reserve.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.reserve.post>[0]
        options?: Parameters<typeof client.v1.commands.reserve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.reserve.post>[0]
            options?: Parameters<typeof client.v1.commands.reserve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.reserve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsResetKey() {
  return ['v1', '/v1/commands/reset', 'POST'] as const
}

export function usePostV1CommandsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.reset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.reset.post>[0]
      options?: Parameters<typeof client.v1.commands.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.commands.reset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.reset.post>[0]
        options?: Parameters<typeof client.v1.commands.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.reset.post>[0]
            options?: Parameters<typeof client.v1.commands.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsUnlockconnectorKey() {
  return ['v1', '/v1/commands/unlockconnector', 'POST'] as const
}

export function usePostV1CommandsUnlockconnector<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.unlockconnector.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.unlockconnector.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.unlockconnector.post>[0]
      options?: Parameters<typeof client.v1.commands.unlockconnector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsUnlockconnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.unlockconnector.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.unlockconnector.post>[0]
        options?: Parameters<typeof client.v1.commands.unlockconnector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.unlockconnector.post>[0]
            options?: Parameters<typeof client.v1.commands.unlockconnector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.unlockconnector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CommandsIdVariablesKey(params: Parameters<typeof client.v1.commands>[0]) {
  return ['v1', '/v1/commands/{id}/variables', params] as const
}

export function useGetV1CommandsIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.commands>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CommandsIdVariablesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.commands(params).variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CommandsIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.commands>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CommandsIdVariablesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.commands(params).variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1CommandsIdVariablesKey() {
  return ['v1', '/v1/commands/{id}/variables', 'PATCH'] as const
}

export function usePatchV1CommandsIdVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.commands>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CommandsIdVariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.commands>['variables']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.commands>['variables']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .commands(params)
          .variables.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConfigurationsKey(
  options?: Parameters<typeof client.v1.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/configurations', keyArgs] as const
}

export function useGetV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.configurations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConfigurationsKey() {
  return ['v1', '/v1/configurations', 'POST'] as const
}

export function usePostV1Configurations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.configurations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.configurations.post>[0]
      options?: Parameters<typeof client.v1.configurations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.configurations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.configurations.post>[0]
        options?: Parameters<typeof client.v1.configurations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.configurations.post>[0]
            options?: Parameters<typeof client.v1.configurations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.configurations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConfigurationsIdKey(
  params: Parameters<typeof client.v1.configurations>[0],
) {
  return ['v1', '/v1/configurations/{id}', params] as const
}

export function useGetV1ConfigurationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConfigurationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.configurations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.configurations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConfigurationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.configurations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.configurations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConnectorsKey(options?: Parameters<typeof client.v1.connectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors', keyArgs] as const
}

export function useGetV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConnectorsKey() {
  return ['v1', '/v1/connectors', 'POST'] as const
}

export function usePostV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connectors.post>[0]
      options?: Parameters<typeof client.v1.connectors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connectors.post>[0]
        options?: Parameters<typeof client.v1.connectors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connectors.post>[0]
            options?: Parameters<typeof client.v1.connectors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connectors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConnectorsIdKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors/{id}', params, keyArgs] as const
}

export function useGetV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ConnectorsIdKey() {
  return ['v1', '/v1/connectors/{id}', 'DELETE'] as const
}

export function useDeleteV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConnectorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connectors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ConnectorsIdKey() {
  return ['v1', '/v1/connectors/{id}', 'PATCH'] as const
}

export function usePatchV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ConnectorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connectors(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DriversKey(options?: Parameters<typeof client.v1.drivers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/drivers', keyArgs] as const
}

export function useGetV1Drivers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.drivers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.drivers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DriversKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.drivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Drivers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.drivers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.drivers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DriversKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.drivers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.drivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DriversKey() {
  return ['v1', '/v1/drivers', 'POST'] as const
}

export function usePostV1Drivers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.drivers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.drivers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.drivers.post>[0]
      options?: Parameters<typeof client.v1.drivers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DriversKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.drivers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.drivers.post>[0]
        options?: Parameters<typeof client.v1.drivers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.drivers.post>[0]
            options?: Parameters<typeof client.v1.drivers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.drivers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DriversIdKey(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: Parameters<ReturnType<typeof client.v1.drivers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/drivers/{id}', params, keyArgs] as const
}

export function useGetV1DriversId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.drivers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DriversIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.drivers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DriversId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.drivers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DriversIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.drivers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DriversIdKey() {
  return ['v1', '/v1/drivers/{id}', 'DELETE'] as const
}

export function useDeleteV1DriversId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DriversIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.drivers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.drivers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1DriversIdKey() {
  return ['v1', '/v1/drivers/{id}', 'PATCH'] as const
}

export function usePatchV1DriversId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.drivers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DriversIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.drivers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.drivers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.drivers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LocationIdKey(
  params: Parameters<typeof client.v1.location>[0],
  options?: Parameters<ReturnType<typeof client.v1.location>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/location/{id}', params, keyArgs] as const
}

export function useGetV1LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.location>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.location(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.location>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.location>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.location(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1LocationIdKey() {
  return ['v1', '/v1/location/{id}', 'DELETE'] as const
}

export function useDeleteV1LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.location>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.location>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.location>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1LocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.location>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.location>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.location>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.location>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.location>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.location(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1LocationIdKey() {
  return ['v1', '/v1/location/{id}', 'PATCH'] as const
}

export function usePatchV1LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.location>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.location>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.location>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.location>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.location>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1LocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.location>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.location>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.location>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.location>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.location>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.location(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LocationsKey(options?: Parameters<typeof client.v1.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/locations', keyArgs] as const
}

export function useGetV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LocationsKey() {
  return ['v1', '/v1/locations', 'POST'] as const
}

export function usePostV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.locations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.locations.post>[0]
      options?: Parameters<typeof client.v1.locations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.locations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.locations.post>[0]
        options?: Parameters<typeof client.v1.locations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.locations.post>[0]
            options?: Parameters<typeof client.v1.locations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.locations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OrganizationsKey(
  options?: Parameters<typeof client.v1.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations', keyArgs] as const
}

export function useGetV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OrganizationsIdKey(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/organizations/{id}', params, keyArgs] as const
}

export function useGetV1OrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1OrganizationsIdKey() {
  return ['v1', '/v1/organizations/{id}', 'PATCH'] as const
}

export function usePatchV1OrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1OrganizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.organizations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RealtimeKey() {
  return ['v1', '/v1/realtime'] as const
}

export function useGetV1Realtime<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.realtime.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.realtime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1RealtimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.realtime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Realtime<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.realtime.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.realtime.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1RealtimeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.realtime.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.realtime.get(clientOptions)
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

export function getGetV1ReservationsIdKey(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: Parameters<ReturnType<typeof client.v1.reservations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/reservations/{id}', params, keyArgs] as const
}

export function useGetV1ReservationsId<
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
        ? getGetV1ReservationsIdKey(params, clientOptions)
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

export function useImmutableGetV1ReservationsId<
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
        ? getGetV1ReservationsIdKey(params, clientOptions)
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

export function getPatchV1ReservationsIdKey() {
  return ['v1', '/v1/reservations/{id}', 'PATCH'] as const
}

export function usePatchV1ReservationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ReservationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.reservations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.reservations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.reservations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TokensKey(options?: Parameters<typeof client.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens', keyArgs] as const
}

export function useGetV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TokensKey() {
  return ['v1', '/v1/tokens', 'POST'] as const
}

export function usePostV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.tokens.post>[0]
      options?: Parameters<typeof client.v1.tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.tokens.post>[0]
        options?: Parameters<typeof client.v1.tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.tokens.post>[0]
            options?: Parameters<typeof client.v1.tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TokensIdKey(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tokens/{id}', params, keyArgs] as const
}

export function useGetV1TokensId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokensIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TokensId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TokensIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1TokensIdKey() {
  return ['v1', '/v1/tokens/{id}', 'DELETE'] as const
}

export function useDeleteV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokens(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1TokensIdKey() {
  return ['v1', '/v1/tokens/{id}', 'PATCH'] as const
}

export function usePatchV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1TokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tokens>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tokens>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokens(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TransactionsKey(
  options?: Parameters<typeof client.v1.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transactions', keyArgs] as const
}

export function useGetV1Transactions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Transactions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TransactionsIdKey(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transactions/{id}', params, keyArgs] as const
}

export function useGetV1TransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TransactionsIdCostKey(
  params: Parameters<typeof client.v1.transactions>[0],
) {
  return ['v1', '/v1/transactions/{id}/cost', params] as const
}

export function useGetV1TransactionsIdCost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transactions>['cost']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsIdCostKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions(params).cost.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TransactionsIdCost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.transactions>['cost']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TransactionsIdCostKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.transactions>['cost']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.transactions(params).cost.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VehiclesKey(options?: Parameters<typeof client.v1.vehicles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/vehicles', keyArgs] as const
}

export function useGetV1Vehicles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vehicles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.vehicles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Vehicles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.vehicles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.vehicles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.vehicles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VehiclesIdKey(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.v1.vehicles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/vehicles/{id}', params, keyArgs] as const
}

export function useGetV1VehiclesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VehiclesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VehiclesIdBatteryKey(params: Parameters<typeof client.v1.vehicles>[0]) {
  return ['v1', '/v1/vehicles/{id}/battery', params] as const
}

export function useGetV1VehiclesIdBattery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['battery']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdBatteryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).battery.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VehiclesIdBattery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['battery']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdBatteryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['battery']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).battery.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VehiclesIdChargeKey(params: Parameters<typeof client.v1.vehicles>[0]) {
  return ['v1', '/v1/vehicles/{id}/charge', params] as const
}

export function useGetV1VehiclesIdCharge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdChargeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).charge.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VehiclesIdCharge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdChargeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).charge.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1VehiclesIdChargeKey() {
  return ['v1', '/v1/vehicles/{id}/charge', 'POST'] as const
}

export function usePostV1VehiclesIdCharge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1VehiclesIdChargeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['charge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.vehicles>['charge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.vehicles(params).charge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1VehiclesIdLocationKey(params: Parameters<typeof client.v1.vehicles>[0]) {
  return ['v1', '/v1/vehicles/{id}/location', params] as const
}

export function useGetV1VehiclesIdLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['location']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdLocationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).location.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VehiclesIdLocation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['location']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdLocationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['location']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).location.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1VehiclesIdOdometerKey(params: Parameters<typeof client.v1.vehicles>[0]) {
  return ['v1', '/v1/vehicles/{id}/odometer', params] as const
}

export function useGetV1VehiclesIdOdometer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['odometer']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdOdometerKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).odometer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1VehiclesIdOdometer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.vehicles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.vehicles>['odometer']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VehiclesIdOdometerKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.vehicles>['odometer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.vehicles(params).odometer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
