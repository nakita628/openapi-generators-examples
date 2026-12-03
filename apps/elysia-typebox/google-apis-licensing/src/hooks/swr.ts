import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppsKey() {
  return ['apps'] as const
}

export function getPostAppsLicensingV1ProductProductIdSkuSkuIdUserKey() {
  return ['apps', '/apps/licensing/v1/product/{productId}/sku/{skuId}/user', 'POST'] as const
}

export function usePostAppsLicensingV1ProductProductIdSkuSkuIdUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsLicensingV1ProductProductIdSkuSkuIdUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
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
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .sku(params2)
          .user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
) {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .sku(params2)
          .user(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .sku(params2)
          .user(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey() {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    'PUT',
  ] as const
}

export function usePutAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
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
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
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
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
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
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .sku(params2)
          .user(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey() {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    'DELETE',
  ] as const
}

export function useDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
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
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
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
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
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
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .sku(params2)
          .user(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey() {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    'PATCH',
  ] as const
}

export function usePatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['patch']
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
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .sku(params2)
          .user(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppsLicensingV1ProductProductIdSkuSkuIdUsersKey(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/users',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAppsLicensingV1ProductProductIdSkuSkuIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsLicensingV1ProductProductIdSkuSkuIdUsersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .sku(params2)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsLicensingV1ProductProductIdSkuSkuIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsLicensingV1ProductProductIdSkuSkuIdUsersKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .sku(params2)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsLicensingV1ProductProductIdUsersKey(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/licensing/v1/product/{productId}/users', params, keyArgs] as const
}

export function useGetAppsLicensingV1ProductProductIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsLicensingV1ProductProductIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsLicensingV1ProductProductIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsLicensingV1ProductProductIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apps.licensing.v1
          .product(params)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
