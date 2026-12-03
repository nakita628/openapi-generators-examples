import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getGetV3VaultPaymentTokensKey(
  options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/vault/payment-tokens', keyArgs] as const
}

export function useGetV3VaultPaymentTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3VaultPaymentTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.vault['payment-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3VaultPaymentTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v3.vault)['payment-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3VaultPaymentTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.vault['payment-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3VaultPaymentTokensKey() {
  return ['v3', '/v3/vault/payment-tokens', 'POST'] as const
}

export function usePostV3VaultPaymentTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[0]
      options?: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3VaultPaymentTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v3.vault)['payment-tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[0]
        options?: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[0]
            options?: Parameters<(typeof client.v3.vault)['payment-tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.vault['payment-tokens'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3VaultPaymentTokensIdKey(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
) {
  return ['v3', '/v3/vault/payment-tokens/{id}', params] as const
}

export function useGetV3VaultPaymentTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3VaultPaymentTokensIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.vault['payment-tokens'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3VaultPaymentTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3VaultPaymentTokensIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.vault['payment-tokens'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3VaultPaymentTokensIdKey() {
  return ['v3', '/v3/vault/payment-tokens/{id}', 'DELETE'] as const
}

export function useDeleteV3VaultPaymentTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['payment-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3VaultPaymentTokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v3.vault)['payment-tokens']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.vault['payment-tokens'](params).delete(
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

export function getPostV3VaultSetupTokensKey() {
  return ['v3', '/v3/vault/setup-tokens', 'POST'] as const
}

export function usePostV3VaultSetupTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[0]
      options?: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3VaultSetupTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v3.vault)['setup-tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[0]
        options?: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[0]
            options?: Parameters<(typeof client.v3.vault)['setup-tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.vault['setup-tokens'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3VaultSetupTokensIdKey(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
) {
  return ['v3', '/v3/vault/setup-tokens/{id}', params] as const
}

export function useGetV3VaultSetupTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3VaultSetupTokensIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.vault['setup-tokens'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3VaultSetupTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v3.vault)['setup-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3VaultSetupTokensIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v3.vault)['setup-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.vault['setup-tokens'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
