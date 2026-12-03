import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1MattersKey(options?: Parameters<typeof client.v1.matters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters', keyArgs] as const
}

export function useGetV1Matters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.matters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Matters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.matters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MattersKey() {
  return ['v1', '/v1/matters', 'POST'] as const
}

export function usePostV1Matters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.matters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.matters.post>[0]
      options?: Parameters<typeof client.v1.matters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MattersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.matters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.matters.post>[0]
        options?: Parameters<typeof client.v1.matters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.matters.post>[0]
            options?: Parameters<typeof client.v1.matters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.matters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MattersMatterIdKey(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}', params, keyArgs] as const
}

export function useGetV1MattersMatterId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MattersMatterId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1MattersMatterIdKey() {
  return ['v1', '/v1/matters/{matterId}', 'PUT'] as const
}

export function usePutV1MattersMatterId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.matters>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MattersMatterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.matters>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.matters>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.matters(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MattersMatterIdKey() {
  return ['v1', '/v1/matters/{matterId}', 'DELETE'] as const
}

export function useDeleteV1MattersMatterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MattersMatterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.matters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MattersMatterIdExportsKey(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/exports', params, keyArgs] as const
}

export function useGetV1MattersMatterIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdExportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).exports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MattersMatterIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdExportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).exports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MattersMatterIdExportsKey() {
  return ['v1', '/v1/matters/{matterId}/exports', 'POST'] as const
}

export function usePostV1MattersMatterIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MattersMatterIdExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.matters(params).exports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MattersMatterIdExportsExportIdKey(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
) {
  return ['v1', '/v1/matters/{matterId}/exports/{exportId}', params, params2] as const
}

export function useGetV1MattersMatterIdExportsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdExportsExportIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).exports(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MattersMatterIdExportsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdExportsExportIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).exports(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1MattersMatterIdExportsExportIdKey() {
  return ['v1', '/v1/matters/{matterId}/exports/{exportId}', 'DELETE'] as const
}

export function useDeleteV1MattersMatterIdExportsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MattersMatterIdExportsExportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .matters(params)
          .exports(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MattersMatterIdHoldsKey(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/holds', params, keyArgs] as const
}

export function useGetV1MattersMatterIdHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdHoldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).holds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MattersMatterIdHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdHoldsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).holds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MattersMatterIdHoldsKey() {
  return ['v1', '/v1/matters/{matterId}/holds', 'POST'] as const
}

export function usePostV1MattersMatterIdHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MattersMatterIdHoldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.matters(params).holds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MattersMatterIdHoldsHoldIdKey(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}', params, params2, keyArgs] as const
}

export function useGetV1MattersMatterIdHoldsHoldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdHoldsHoldIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).holds(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MattersMatterIdHoldsHoldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdHoldsHoldIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).holds(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1MattersMatterIdHoldsHoldIdKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}', 'PUT'] as const
}

export function usePutV1MattersMatterIdHoldsHoldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1MattersMatterIdHoldsHoldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .matters(params)
          .holds(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MattersMatterIdHoldsHoldIdKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}', 'DELETE'] as const
}

export function useDeleteV1MattersMatterIdHoldsHoldId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MattersMatterIdHoldsHoldIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .matters(params)
          .holds(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MattersMatterIdHoldsHoldIdAccountsKey(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
) {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}/accounts', params, params2] as const
}

export function useGetV1MattersMatterIdHoldsHoldIdAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdHoldsHoldIdAccountsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .matters(params)
          .holds(params2)
          .accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MattersMatterIdHoldsHoldIdAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdHoldsHoldIdAccountsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .matters(params)
          .holds(params2)
          .accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MattersMatterIdHoldsHoldIdAccountsKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}/accounts', 'POST'] as const
}

export function usePostV1MattersMatterIdHoldsHoldIdAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MattersMatterIdHoldsHoldIdAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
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
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .matters(params)
          .holds(params2)
          .accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}/accounts/{accountId}', 'DELETE'] as const
}

export function useDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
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
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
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
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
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
                ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .matters(params)
          .holds(params2)
          .accounts(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MattersMatterIdSavedQueriesKey(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/savedQueries', params, keyArgs] as const
}

export function useGetV1MattersMatterIdSavedQueries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdSavedQueriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).savedQueries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MattersMatterIdSavedQueries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdSavedQueriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.matters(params).savedQueries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1MattersMatterIdSavedQueriesKey() {
  return ['v1', '/v1/matters/{matterId}/savedQueries', 'POST'] as const
}

export function usePostV1MattersMatterIdSavedQueries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1MattersMatterIdSavedQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .matters(params)
          .savedQueries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1MattersMatterIdSavedQueriesSavedQueryIdKey(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
) {
  return ['v1', '/v1/matters/{matterId}/savedQueries/{savedQueryId}', params, params2] as const
}

export function useGetV1MattersMatterIdSavedQueriesSavedQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdSavedQueriesSavedQueryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .matters(params)
          .savedQueries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1MattersMatterIdSavedQueriesSavedQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1MattersMatterIdSavedQueriesSavedQueryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .matters(params)
          .savedQueries(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdKey() {
  return ['v1', '/v1/matters/{matterId}/savedQueries/{savedQueryId}', 'DELETE'] as const
}

export function useDeleteV1MattersMatterIdSavedQueriesSavedQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .matters(params)
          .savedQueries(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1NameKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}', params, keyArgs] as const
}

export function useGetV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1NameKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
