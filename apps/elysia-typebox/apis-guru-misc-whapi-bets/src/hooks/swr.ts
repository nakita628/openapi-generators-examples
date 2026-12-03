import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBetKey() {
  return ['bet'] as const
}

export function getBetslipsKey() {
  return ['betslips'] as const
}

export function getFreebetsKey() {
  return ['freebets'] as const
}

export function getHistoryKey() {
  return ['history'] as const
}

export function getBetIdKey() {
  return ['{betId}'] as const
}

export function getPostBetComplexKey() {
  return ['bet', '/bet/complex', 'POST'] as const
}

export function usePostBetComplex<
  TError = Exclude<Awaited<ReturnType<typeof client.bet.complex.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bet.complex.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bet.complex.post>[0]
      options: Parameters<typeof client.bet.complex.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetComplexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bet.complex.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bet.complex.post>[0]
        options: Parameters<typeof client.bet.complex.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bet.complex.post>[0]
            options: Parameters<typeof client.bet.complex.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bet.complex.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBetSingleKey() {
  return ['bet', '/bet/single', 'POST'] as const
}

export function usePostBetSingle<
  TError = Exclude<Awaited<ReturnType<typeof client.bet.single.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bet.single.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bet.single.post>[0]
      options: Parameters<typeof client.bet.single.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetSingleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bet.single.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bet.single.post>[0]
        options: Parameters<typeof client.bet.single.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bet.single.post>[0]
            options: Parameters<typeof client.bet.single.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bet.single.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBetslipsKey() {
  return ['betslips', '/betslips', 'POST'] as const
}

export function usePostBetslips<
  TError = Exclude<Awaited<ReturnType<typeof client.betslips.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.betslips.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.betslips.post>[0]
      options: Parameters<typeof client.betslips.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBetslipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.betslips.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.betslips.post>[0]
        options: Parameters<typeof client.betslips.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.betslips.post>[0]
            options: Parameters<typeof client.betslips.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.betslips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFreebetsKey(options: Parameters<typeof client.freebets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['freebets', '/freebets', keyArgs] as const
}

export function useGetFreebets<
  TError = Exclude<Awaited<ReturnType<typeof client.freebets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.freebets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.freebets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFreebetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.freebets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.freebets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFreebets<
  TError = Exclude<Awaited<ReturnType<typeof client.freebets.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.freebets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.freebets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFreebetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.freebets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.freebets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHistoryKey(options: Parameters<typeof client.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history', keyArgs] as const
}

export function useGetHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.history.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBetIdCashinKey() {
  return ['{betId}', '/{betId}/cashin', 'PUT'] as const
}

export function usePutBetIdCashin<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['cashin']['put']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['cashin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['cashin']['put']>[0]
        options: Parameters<ReturnType<typeof client>['cashin']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBetIdCashinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['cashin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['cashin']['put']>[0]
        options: Parameters<ReturnType<typeof client>['cashin']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client>['cashin']['put']>[0]
            options: Parameters<ReturnType<typeof client>['cashin']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).cashin.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
