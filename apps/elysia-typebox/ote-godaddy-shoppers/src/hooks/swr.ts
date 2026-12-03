import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1ShoppersSubaccountKey() {
  return ['v1', '/v1/shoppers/subaccount', 'POST'] as const
}

export function usePostV1ShoppersSubaccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shoppers.subaccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.shoppers.subaccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.shoppers.subaccount.post>[0]
      options?: Parameters<typeof client.v1.shoppers.subaccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ShoppersSubaccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.shoppers.subaccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.shoppers.subaccount.post>[0]
        options?: Parameters<typeof client.v1.shoppers.subaccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.shoppers.subaccount.post>[0]
            options?: Parameters<typeof client.v1.shoppers.subaccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shoppers.subaccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ShoppersShopperIdKey(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: Parameters<ReturnType<typeof client.v1.shoppers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shoppers/{shopperId}', params, keyArgs] as const
}

export function useGetV1ShoppersShopperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shoppers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShoppersShopperIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shoppers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ShoppersShopperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shoppers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShoppersShopperIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shoppers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ShoppersShopperIdKey() {
  return ['v1', '/v1/shoppers/{shopperId}', 'POST'] as const
}

export function usePostV1ShoppersShopperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ShoppersShopperIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.shoppers>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shoppers(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ShoppersShopperIdKey() {
  return ['v1', '/v1/shoppers/{shopperId}', 'DELETE'] as const
}

export function useDeleteV1ShoppersShopperId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ShoppersShopperIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.shoppers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shoppers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ShoppersShopperIdFactorsPasswordKey() {
  return ['v1', '/v1/shoppers/{shopperId}/factors/password', 'PUT'] as const
}

export function usePutV1ShoppersShopperIdFactorsPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ShoppersShopperIdFactorsPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.shoppers>['factors']['password']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.shoppers>['factors']['password']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .shoppers(params)
          .factors.password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ShoppersShopperIdStatusKey(
  params: Parameters<typeof client.v1.shoppers>[0],
  options: Parameters<ReturnType<typeof client.v1.shoppers>['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shoppers/{shopperId}/status', params, keyArgs] as const
}

export function useGetV1ShoppersShopperIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.shoppers>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShoppersShopperIdStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shoppers(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ShoppersShopperIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shoppers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.shoppers>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShoppersShopperIdStatusKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shoppers>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shoppers(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
