import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getAccountstatusesKey() {
  return ['accountstatuses'] as const
}

export function getAccounttaxKey() {
  return ['accounttax'] as const
}

export function getDatafeedsKey() {
  return ['datafeeds'] as const
}

export function getDatafeedstatusesKey() {
  return ['datafeedstatuses'] as const
}

export function getLiasettingsKey() {
  return ['liasettings'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getPosKey() {
  return ['pos'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getProductstatusesKey() {
  return ['productstatuses'] as const
}

export function getShippingsettingsKey() {
  return ['shippingsettings'] as const
}

export function getMerchantIdKey() {
  return ['{merchantId}'] as const
}

export function getGetAccountsAuthinfoKey() {
  return ['accounts', '/accounts/authinfo'] as const
}

export function useGetAccountsAuthinfo<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.authinfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.authinfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.authinfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountsAuthinfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounts.authinfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.authinfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAuthinfo<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.authinfo.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.authinfo.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.authinfo.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountsAuthinfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounts.authinfo.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.authinfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsBatchKey() {
  return ['accounts', '/accounts/batch', 'POST'] as const
}

export function usePostAccountsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.batch.post>[0]
      options?: Parameters<typeof client.accounts.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounts.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.batch.post>[0]
        options?: Parameters<typeof client.accounts.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.batch.post>[0]
            options?: Parameters<typeof client.accounts.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountstatusesBatchKey() {
  return ['accountstatuses', '/accountstatuses/batch', 'POST'] as const
}

export function usePostAccountstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accountstatuses.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accountstatuses.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accountstatuses.batch.post>[0]
      options?: Parameters<typeof client.accountstatuses.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountstatusesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.accountstatuses.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accountstatuses.batch.post>[0]
        options?: Parameters<typeof client.accountstatuses.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accountstatuses.batch.post>[0]
            options?: Parameters<typeof client.accountstatuses.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accountstatuses.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccounttaxBatchKey() {
  return ['accounttax', '/accounttax/batch', 'POST'] as const
}

export function usePostAccounttaxBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.accounttax.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounttax.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounttax.batch.post>[0]
      options?: Parameters<typeof client.accounttax.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccounttaxBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounttax.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounttax.batch.post>[0]
        options?: Parameters<typeof client.accounttax.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounttax.batch.post>[0]
            options?: Parameters<typeof client.accounttax.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounttax.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatafeedsBatchKey() {
  return ['datafeeds', '/datafeeds/batch', 'POST'] as const
}

export function usePostDatafeedsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datafeeds.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.datafeeds.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.datafeeds.batch.post>[0]
      options?: Parameters<typeof client.datafeeds.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatafeedsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.datafeeds.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.datafeeds.batch.post>[0]
        options?: Parameters<typeof client.datafeeds.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.datafeeds.batch.post>[0]
            options?: Parameters<typeof client.datafeeds.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.datafeeds.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDatafeedstatusesBatchKey() {
  return ['datafeedstatuses', '/datafeedstatuses/batch', 'POST'] as const
}

export function usePostDatafeedstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.datafeedstatuses.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.datafeedstatuses.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.datafeedstatuses.batch.post>[0]
      options?: Parameters<typeof client.datafeedstatuses.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatafeedstatusesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.datafeedstatuses.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.datafeedstatuses.batch.post>[0]
        options?: Parameters<typeof client.datafeedstatuses.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.datafeedstatuses.batch.post>[0]
            options?: Parameters<typeof client.datafeedstatuses.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.datafeedstatuses.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLiasettingsBatchKey() {
  return ['liasettings', '/liasettings/batch', 'POST'] as const
}

export function usePostLiasettingsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.liasettings.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.liasettings.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.liasettings.batch.post>[0]
      options?: Parameters<typeof client.liasettings.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLiasettingsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.liasettings.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.liasettings.batch.post>[0]
        options?: Parameters<typeof client.liasettings.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.liasettings.batch.post>[0]
            options?: Parameters<typeof client.liasettings.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.liasettings.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLiasettingsPosdataprovidersKey() {
  return ['liasettings', '/liasettings/posdataproviders'] as const
}

export function useGetLiasettingsPosdataproviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.liasettings.posdataproviders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiasettingsPosdataprovidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.liasettings.posdataproviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLiasettingsPosdataproviders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.liasettings.posdataproviders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLiasettingsPosdataprovidersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.liasettings.posdataproviders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.liasettings.posdataproviders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrdersBatchKey() {
  return ['orders', '/orders/batch', 'POST'] as const
}

export function usePostOrdersBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.batch.post>[0]
      options?: Parameters<typeof client.orders.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orders.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.batch.post>[0]
        options?: Parameters<typeof client.orders.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.batch.post>[0]
            options?: Parameters<typeof client.orders.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPosBatchKey() {
  return ['pos', '/pos/batch', 'POST'] as const
}

export function usePostPosBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.pos.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pos.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pos.batch.post>[0]
      options?: Parameters<typeof client.pos.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPosBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pos.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pos.batch.post>[0]
        options?: Parameters<typeof client.pos.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pos.batch.post>[0]
            options?: Parameters<typeof client.pos.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.pos.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProductsBatchKey() {
  return ['products', '/products/batch', 'POST'] as const
}

export function usePostProductsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.products.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.products.batch.post>[0]
      options?: Parameters<typeof client.products.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.products.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.products.batch.post>[0]
        options?: Parameters<typeof client.products.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.products.batch.post>[0]
            options?: Parameters<typeof client.products.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.products.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProductstatusesBatchKey() {
  return ['productstatuses', '/productstatuses/batch', 'POST'] as const
}

export function usePostProductstatusesBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.productstatuses.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.productstatuses.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.productstatuses.batch.post>[0]
      options?: Parameters<typeof client.productstatuses.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductstatusesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.productstatuses.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.productstatuses.batch.post>[0]
        options?: Parameters<typeof client.productstatuses.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.productstatuses.batch.post>[0]
            options?: Parameters<typeof client.productstatuses.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.productstatuses.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShippingsettingsBatchKey() {
  return ['shippingsettings', '/shippingsettings/batch', 'POST'] as const
}

export function usePostShippingsettingsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.shippingsettings.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.shippingsettings.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shippingsettings.batch.post>[0]
      options?: Parameters<typeof client.shippingsettings.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShippingsettingsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shippingsettings.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shippingsettings.batch.post>[0]
        options?: Parameters<typeof client.shippingsettings.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shippingsettings.batch.post>[0]
            options?: Parameters<typeof client.shippingsettings.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shippingsettings.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdAccountsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accounts', params, keyArgs] as const
}

export function useGetMerchantIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccountsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantIdAccountsKey() {
  return ['{merchantId}', '/{merchantId}/accounts', 'POST'] as const
}

export function usePostMerchantIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['accounts']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['accounts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['accounts']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['accounts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['accounts']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['accounts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdAccountsAccountIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
) {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}', params, params2] as const
}

export function useGetMerchantIdAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccountsAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accounts(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccountsAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accounts(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMerchantIdAccountsAccountIdKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}', 'PUT'] as const
}

export function usePutMerchantIdAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMerchantIdAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).accounts(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMerchantIdAccountsAccountIdKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}', 'DELETE'] as const
}

export function useDeleteMerchantIdAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMerchantIdAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).accounts(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdAccountsAccountIdClaimwebsiteKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}/claimwebsite', 'POST'] as const
}

export function usePostMerchantIdAccountsAccountIdClaimwebsite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdAccountsAccountIdClaimwebsiteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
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
              ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['accounts']>['claimwebsite']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .accounts(params2)
          .claimwebsite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdAccountsAccountIdLinkKey() {
  return ['{merchantId}', '/{merchantId}/accounts/{accountId}/link', 'POST'] as const
}

export function usePostMerchantIdAccountsAccountIdLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdAccountsAccountIdLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['accounts']>['link']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['accounts']>['link']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .accounts(params2)
          .link.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdAccountstatusesKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accountstatuses', params, keyArgs] as const
}

export function useGetMerchantIdAccountstatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccountstatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accountstatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdAccountstatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['accountstatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccountstatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accountstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accountstatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdAccountstatusesAccountIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accountstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/accountstatuses/{accountId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMerchantIdAccountstatusesAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accountstatuses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccountstatusesAccountIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accountstatuses(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdAccountstatusesAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accountstatuses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccountstatusesAccountIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accountstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accountstatuses(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdAccounttaxKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/accounttax', params, keyArgs] as const
}

export function useGetMerchantIdAccounttax<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccounttaxKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accounttax.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdAccounttax<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['accounttax']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccounttaxKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['accounttax']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accounttax.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdAccounttaxAccountIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
) {
  return ['{merchantId}', '/{merchantId}/accounttax/{accountId}', params, params2] as const
}

export function useGetMerchantIdAccounttaxAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccounttaxAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accounttax(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdAccounttaxAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdAccounttaxAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).accounttax(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMerchantIdAccounttaxAccountIdKey() {
  return ['{merchantId}', '/{merchantId}/accounttax/{accountId}', 'PUT'] as const
}

export function usePutMerchantIdAccounttaxAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['accounttax']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMerchantIdAccounttaxAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['accounttax']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['accounttax']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).accounttax(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdDatafeedsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/datafeeds', params, keyArgs] as const
}

export function useGetMerchantIdDatafeeds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdDatafeedsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).datafeeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdDatafeeds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['datafeeds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdDatafeedsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).datafeeds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantIdDatafeedsKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds', 'POST'] as const
}

export function usePostMerchantIdDatafeeds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['datafeeds']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['datafeeds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdDatafeedsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeeds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['datafeeds']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['datafeeds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['datafeeds']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['datafeeds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).datafeeds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdDatafeedsDatafeedIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
) {
  return ['{merchantId}', '/{merchantId}/datafeeds/{datafeedId}', params, params2] as const
}

export function useGetMerchantIdDatafeedsDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdDatafeedsDatafeedIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).datafeeds(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdDatafeedsDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdDatafeedsDatafeedIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).datafeeds(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMerchantIdDatafeedsDatafeedIdKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds/{datafeedId}', 'PUT'] as const
}

export function usePutMerchantIdDatafeedsDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMerchantIdDatafeedsDatafeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).datafeeds(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMerchantIdDatafeedsDatafeedIdKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds/{datafeedId}', 'DELETE'] as const
}

export function useDeleteMerchantIdDatafeedsDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMerchantIdDatafeedsDatafeedIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .datafeeds(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdDatafeedsDatafeedIdFetchNowKey() {
  return ['{merchantId}', '/{merchantId}/datafeeds/{datafeedId}/fetchNow', 'POST'] as const
}

export function usePostMerchantIdDatafeedsDatafeedIdFetchNow<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeeds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdDatafeedsDatafeedIdFetchNowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']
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
              ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['datafeeds']>['fetchNow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .datafeeds(params2)
          .fetchNow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdDatafeedstatusesKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/datafeedstatuses', params, keyArgs] as const
}

export function useGetMerchantIdDatafeedstatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdDatafeedstatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).datafeedstatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdDatafeedstatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['datafeedstatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdDatafeedstatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['datafeedstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).datafeedstatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdDatafeedstatusesDatafeedIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeedstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/datafeedstatuses/{datafeedId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMerchantIdDatafeedstatusesDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeedstatuses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdDatafeedstatusesDatafeedIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).datafeedstatuses(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdDatafeedstatusesDatafeedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['datafeedstatuses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdDatafeedstatusesDatafeedIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['datafeedstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).datafeedstatuses(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdLiasettingsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/liasettings', params, keyArgs] as const
}

export function useGetMerchantIdLiasettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdLiasettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).liasettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdLiasettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['liasettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdLiasettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['liasettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).liasettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdLiasettingsAccountIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
) {
  return ['{merchantId}', '/{merchantId}/liasettings/{accountId}', params, params2] as const
}

export function useGetMerchantIdLiasettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdLiasettingsAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).liasettings(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdLiasettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdLiasettingsAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).liasettings(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMerchantIdLiasettingsAccountIdKey() {
  return ['{merchantId}', '/{merchantId}/liasettings/{accountId}', 'PUT'] as const
}

export function usePutMerchantIdLiasettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMerchantIdLiasettingsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['liasettings']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).liasettings(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdLiasettingsAccountIdAccessiblegmbaccountsKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/accessiblegmbaccounts',
    params,
    params2,
  ] as const
}

export function useGetMerchantIdLiasettingsAccountIdAccessiblegmbaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdLiasettingsAccountIdAccessiblegmbaccountsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .liasettings(params2)
          .accessiblegmbaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdLiasettingsAccountIdAccessiblegmbaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdLiasettingsAccountIdAccessiblegmbaccountsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['accessiblegmbaccounts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .liasettings(params2)
          .accessiblegmbaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantIdLiasettingsAccountIdRequestgmbaccessKey() {
  return ['{merchantId}', '/{merchantId}/liasettings/{accountId}/requestgmbaccess', 'POST'] as const
}

export function usePostMerchantIdLiasettingsAccountIdRequestgmbaccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdLiasettingsAccountIdRequestgmbaccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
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
              ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['liasettings']>['requestgmbaccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .liasettings(params2)
          .requestgmbaccess.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryKey() {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/requestinventoryverification/{country}',
    'POST',
  ] as const
}

export function usePostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMerchantIdLiasettingsAccountIdRequestinventoryverificationCountryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
          >['post']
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
                ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['liasettings']>['requestinventoryverification']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .liasettings(params2)
          .requestinventoryverification(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdLiasettingsAccountIdSetinventoryverificationcontactKey() {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/setinventoryverificationcontact',
    'POST',
  ] as const
}

export function usePostMerchantIdLiasettingsAccountIdSetinventoryverificationcontact<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['liasettings']
        >['setinventoryverificationcontact']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['liasettings']
            >['setinventoryverificationcontact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client>['liasettings']
          >['setinventoryverificationcontact']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client>['liasettings']
          >['setinventoryverificationcontact']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMerchantIdLiasettingsAccountIdSetinventoryverificationcontactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['liasettings']
            >['setinventoryverificationcontact']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client>['liasettings']
          >['setinventoryverificationcontact']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client>['liasettings']
          >['setinventoryverificationcontact']['post']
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
                ReturnType<typeof client>['liasettings']
              >['setinventoryverificationcontact']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client>['liasettings']
              >['setinventoryverificationcontact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .liasettings(params2)
          .setinventoryverificationcontact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdLiasettingsAccountIdSetposdataproviderKey() {
  return [
    '{merchantId}',
    '/{merchantId}/liasettings/{accountId}/setposdataprovider',
    'POST',
  ] as const
}

export function usePostMerchantIdLiasettingsAccountIdSetposdataprovider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['liasettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdLiasettingsAccountIdSetposdataproviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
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
              ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['liasettings']>['setposdataprovider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .liasettings(params2)
          .setposdataprovider.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceKey() {
  return [
    '{merchantId}',
    '/{merchantId}/orderinvoices/{orderId}/createChargeInvoice',
    'POST',
  ] as const
}

export function usePostMerchantIdOrderinvoicesOrderIdCreateChargeInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderinvoices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrderinvoicesOrderIdCreateChargeInvoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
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
              ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orderinvoices']>['createChargeInvoice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orderinvoices(params2)
          .createChargeInvoice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceKey() {
  return [
    '{merchantId}',
    '/{merchantId}/orderinvoices/{orderId}/createRefundInvoice',
    'POST',
  ] as const
}

export function usePostMerchantIdOrderinvoicesOrderIdCreateRefundInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderinvoices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrderinvoicesOrderIdCreateRefundInvoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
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
              ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orderinvoices']>['createRefundInvoice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orderinvoices(params2)
          .createRefundInvoice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdOrderreportsDisbursementsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/orderreports/disbursements', params, keyArgs] as const
}

export function useGetMerchantIdOrderreportsDisbursements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrderreportsDisbursementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orderreports.disbursements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdOrderreportsDisbursements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['orderreports']['disbursements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrderreportsDisbursementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orderreports']['disbursements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orderreports.disbursements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/orderreports/disbursements/{disbursementId}/transactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMerchantIdOrderreportsDisbursementsDisbursementIdTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orderreports']['disbursements']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['orderreports']['disbursements']
            >['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['orderreports']['disbursements']
            >['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .orderreports.disbursements(params2)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdOrderreportsDisbursementsDisbursementIdTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client>['orderreports']['disbursements']
        >['transactions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreports']['disbursements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['orderreports']['disbursements']
            >['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['orderreports']['disbursements']>['transactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrderreportsDisbursementsDisbursementIdTransactionsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['orderreports']['disbursements']
            >['transactions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .orderreports.disbursements(params2)
          .transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdOrderreturnsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/orderreturns', params, keyArgs] as const
}

export function useGetMerchantIdOrderreturns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrderreturnsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orderreturns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdOrderreturns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['orderreturns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrderreturnsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orderreturns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orderreturns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdOrderreturnsReturnIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
) {
  return ['{merchantId}', '/{merchantId}/orderreturns/{returnId}', params, params2] as const
}

export function useGetMerchantIdOrderreturnsReturnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrderreturnsReturnIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orderreturns(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdOrderreturnsReturnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orderreturns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrderreturnsReturnIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orderreturns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orderreturns(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdOrdersKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/orders', params, keyArgs] as const
}

export function useGetMerchantIdOrders<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['orders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdOrders<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['orders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['orders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdOrdersOrderIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
) {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}', params, params2] as const
}

export function useGetMerchantIdOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).orders(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdAcknowledgeKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/acknowledge', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdAcknowledgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['acknowledge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .acknowledge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdCancelKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/cancel', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdCancelLineItemKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/cancelLineItem', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdCancelLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdCancelLineItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['cancelLineItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .cancelLineItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdInStoreRefundLineItemKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/inStoreRefundLineItem', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdInStoreRefundLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdInStoreRefundLineItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['inStoreRefundLineItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .inStoreRefundLineItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdRefundKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/refund', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdRefund<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refund']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refund']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refund']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refund']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['refund']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refund']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refund']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['refund']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['refund']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .refund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdRejectReturnLineItemKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/rejectReturnLineItem', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdRejectReturnLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdRejectReturnLineItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['rejectReturnLineItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .rejectReturnLineItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdReturnLineItemKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/returnLineItem', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdReturnLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdReturnLineItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['returnLineItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .returnLineItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdReturnRefundLineItemKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/returnRefundLineItem', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdReturnRefundLineItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdReturnRefundLineItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['returnRefundLineItem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .returnRefundLineItem.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdSetLineItemMetadataKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/setLineItemMetadata', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdSetLineItemMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdSetLineItemMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['setLineItemMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .setLineItemMetadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdShipLineItemsKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/shipLineItems', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdShipLineItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdShipLineItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['shipLineItems']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .shipLineItems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdTestreturnKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/testreturn', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdTestreturn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdTestreturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['testreturn']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .testreturn.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsKey() {
  return [
    '{merchantId}',
    '/{merchantId}/orders/{orderId}/updateLineItemShippingDetails',
    'POST',
  ] as const
}

export function usePostMerchantIdOrdersOrderIdUpdateLineItemShippingDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdUpdateLineItemShippingDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateLineItemShippingDetails']['post']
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
                ReturnType<typeof client>['orders']
              >['updateLineItemShippingDetails']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['orders']
              >['updateLineItemShippingDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .updateLineItemShippingDetails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdUpdateMerchantOrderIdKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/updateMerchantOrderId', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdUpdateMerchantOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdUpdateMerchantOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['updateMerchantOrderId']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .updateMerchantOrderId.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdOrdersOrderIdUpdateShipmentKey() {
  return ['{merchantId}', '/{merchantId}/orders/{orderId}/updateShipment', 'POST'] as const
}

export function usePostMerchantIdOrdersOrderIdUpdateShipment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdOrdersOrderIdUpdateShipmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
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
              ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['orders']>['updateShipment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .orders(params2)
          .updateShipment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdOrdersbymerchantidMerchantOrderIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/ordersbymerchantid/{merchantOrderId}',
    params,
    params2,
  ] as const
}

export function useGetMerchantIdOrdersbymerchantidMerchantOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrdersbymerchantidMerchantOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).ordersbymerchantid(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdOrdersbymerchantidMerchantOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['ordersbymerchantid']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdOrdersbymerchantidMerchantOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['ordersbymerchantid']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).ordersbymerchantid(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantIdPosTargetMerchantIdInventoryKey() {
  return ['{merchantId}', '/{merchantId}/pos/{targetMerchantId}/inventory', 'POST'] as const
}

export function usePostMerchantIdPosTargetMerchantIdInventory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdPosTargetMerchantIdInventoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['pos']>['inventory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .pos(params2)
          .inventory.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdPosTargetMerchantIdSaleKey() {
  return ['{merchantId}', '/{merchantId}/pos/{targetMerchantId}/sale', 'POST'] as const
}

export function usePostMerchantIdPosTargetMerchantIdSale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdPosTargetMerchantIdSaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['sale']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).pos(params2).sale.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdPosTargetMerchantIdStoreKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
) {
  return ['{merchantId}', '/{merchantId}/pos/{targetMerchantId}/store', params, params2] as const
}

export function useGetMerchantIdPosTargetMerchantIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdPosTargetMerchantIdStoreKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).pos(params2).store.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdPosTargetMerchantIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdPosTargetMerchantIdStoreKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).pos(params2).store.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantIdPosTargetMerchantIdStoreKey() {
  return ['{merchantId}', '/{merchantId}/pos/{targetMerchantId}/store', 'POST'] as const
}

export function usePostMerchantIdPosTargetMerchantIdStore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdPosTargetMerchantIdStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).pos(params2).store.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdPosTargetMerchantIdStoreStoreCodeKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
) {
  return [
    '{merchantId}',
    '/{merchantId}/pos/{targetMerchantId}/store/{storeCode}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetMerchantIdPosTargetMerchantIdStoreStoreCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdPosTargetMerchantIdStoreStoreCodeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).pos(params2).store(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdPosTargetMerchantIdStoreStoreCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdPosTargetMerchantIdStoreStoreCodeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).pos(params2).store(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMerchantIdPosTargetMerchantIdStoreStoreCodeKey() {
  return [
    '{merchantId}',
    '/{merchantId}/pos/{targetMerchantId}/store/{storeCode}',
    'DELETE',
  ] as const
}

export function useDeleteMerchantIdPosTargetMerchantIdStoreStoreCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pos']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pos']>['store']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMerchantIdPosTargetMerchantIdStoreStoreCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['pos']>['store']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .pos(params2)
          .store(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdProductsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/products', params, keyArgs] as const
}

export function useGetMerchantIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantIdProductsKey() {
  return ['{merchantId}', '/{merchantId}/products', 'POST'] as const
}

export function usePostMerchantIdProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['products']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['products']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['products']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['products']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['products']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['products']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdProductsProductIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
) {
  return ['{merchantId}', '/{merchantId}/products/{productId}', params, params2] as const
}

export function useGetMerchantIdProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdProductsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).products(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdProductsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).products(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMerchantIdProductsProductIdKey() {
  return ['{merchantId}', '/{merchantId}/products/{productId}', 'DELETE'] as const
}

export function useDeleteMerchantIdProductsProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMerchantIdProductsProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['products']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['products']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).products(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdProductstatusesKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/productstatuses', params, keyArgs] as const
}

export function useGetMerchantIdProductstatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdProductstatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).productstatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdProductstatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['productstatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdProductstatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['productstatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).productstatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdProductstatusesProductIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/productstatuses/{productId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMerchantIdProductstatusesProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdProductstatusesProductIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).productstatuses(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdProductstatusesProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['productstatuses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdProductstatusesProductIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['productstatuses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).productstatuses(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdShippingsettingsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{merchantId}', '/{merchantId}/shippingsettings', params, keyArgs] as const
}

export function useGetMerchantIdShippingsettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdShippingsettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).shippingsettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdShippingsettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['shippingsettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdShippingsettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['shippingsettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).shippingsettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdShippingsettingsAccountIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
) {
  return ['{merchantId}', '/{merchantId}/shippingsettings/{accountId}', params, params2] as const
}

export function useGetMerchantIdShippingsettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdShippingsettingsAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).shippingsettings(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdShippingsettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdShippingsettingsAccountIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).shippingsettings(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMerchantIdShippingsettingsAccountIdKey() {
  return ['{merchantId}', '/{merchantId}/shippingsettings/{accountId}', 'PUT'] as const
}

export function usePutMerchantIdShippingsettingsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['shippingsettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMerchantIdShippingsettingsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['shippingsettings']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['shippingsettings']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .shippingsettings(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdSupportedCarriersKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/supportedCarriers', params] as const
}

export function useGetMerchantIdSupportedCarriers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['supportedCarriers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdSupportedCarriersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).supportedCarriers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdSupportedCarriers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['supportedCarriers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdSupportedCarriersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedCarriers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).supportedCarriers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdSupportedHolidaysKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/supportedHolidays', params] as const
}

export function useGetMerchantIdSupportedHolidays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['supportedHolidays']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdSupportedHolidaysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).supportedHolidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdSupportedHolidays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['supportedHolidays']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdSupportedHolidaysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedHolidays']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).supportedHolidays.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantIdSupportedPickupServicesKey(params: Parameters<typeof client>[0]) {
  return ['{merchantId}', '/{merchantId}/supportedPickupServices', params] as const
}

export function useGetMerchantIdSupportedPickupServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['supportedPickupServices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdSupportedPickupServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).supportedPickupServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdSupportedPickupServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['supportedPickupServices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdSupportedPickupServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['supportedPickupServices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).supportedPickupServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantIdTestordersKey() {
  return ['{merchantId}', '/{merchantId}/testorders', 'POST'] as const
}

export function usePostMerchantIdTestorders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['testorders']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['testorders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdTestordersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['testorders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['testorders']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['testorders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['testorders']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['testorders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).testorders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdTestordersOrderIdAdvanceKey() {
  return ['{merchantId}', '/{merchantId}/testorders/{orderId}/advance', 'POST'] as const
}

export function usePostMerchantIdTestordersOrderIdAdvance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testorders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdTestordersOrderIdAdvanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']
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
              ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['testorders']>['advance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .testorders(params2)
          .advance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantIdTestordersOrderIdCancelByCustomerKey() {
  return ['{merchantId}', '/{merchantId}/testorders/{orderId}/cancelByCustomer', 'POST'] as const
}

export function usePostMerchantIdTestordersOrderIdCancelByCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testorders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantIdTestordersOrderIdCancelByCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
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
              ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['testorders']>['cancelByCustomer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .testorders(params2)
          .cancelByCustomer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantIdTestordertemplatesTemplateNameKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testordertemplates']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{merchantId}',
    '/{merchantId}/testordertemplates/{templateName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMerchantIdTestordertemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testordertemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdTestordertemplatesTemplateNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).testordertemplates(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantIdTestordertemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['testordertemplates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantIdTestordertemplatesTemplateNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['testordertemplates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).testordertemplates(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
