import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCustomerSupportKey() {
  return ['customer-support'] as const
}

export function getGetCustomerSupportCustomersKey(
  options: Parameters<(typeof client)['customer-support']['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer-support', '/customer-support/customers', keyArgs] as const
}

export function useGetCustomerSupportCustomers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['customer-support']['customers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerSupportCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer-support'].customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomerSupportCustomers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['customer-support']['customers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerSupportCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['customer-support']['customers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer-support'].customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomerSupportCustomersKey() {
  return ['customer-support', '/customer-support/customers', 'POST'] as const
}

export function usePostCustomerSupportCustomers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer-support']['customers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer-support']['customers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['customer-support']['customers']['post']>[0]
      options: Parameters<(typeof client)['customer-support']['customers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomerSupportCustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['customer-support']['customers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['customer-support']['customers']['post']>[0]
        options: Parameters<(typeof client)['customer-support']['customers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['customer-support']['customers']['post']>[0]
            options: Parameters<(typeof client)['customer-support']['customers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['customer-support'].customers.post(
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

export function getGetCustomerSupportCustomersIdKey(
  params: Parameters<(typeof client)['customer-support']['customers']>[0],
  options: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer-support', '/customer-support/customers/{id}', params, keyArgs] as const
}

export function useGetCustomerSupportCustomersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['customer-support']['customers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerSupportCustomersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer-support']
          .customers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomerSupportCustomersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['customer-support']['customers']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerSupportCustomersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer-support']
          .customers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCustomerSupportCustomersIdKey() {
  return ['customer-support', '/customer-support/customers/{id}', 'DELETE'] as const
}

export function useDeleteCustomerSupportCustomersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['customer-support']['customers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client)['customer-support']['customers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomerSupportCustomersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client)['customer-support']['customers']>['delete']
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
              ReturnType<(typeof client)['customer-support']['customers']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['customer-support']['customers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['customer-support']
          .customers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCustomerSupportCustomersIdKey() {
  return ['customer-support', '/customer-support/customers/{id}', 'PATCH'] as const
}

export function usePatchCustomerSupportCustomersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['customer-support']['customers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['patch']>[0]
        options: Parameters<
          ReturnType<(typeof client)['customer-support']['customers']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCustomerSupportCustomersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['customer-support']['customers']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['customer-support']['customers']>['patch']>[0]
        options: Parameters<
          ReturnType<(typeof client)['customer-support']['customers']>['patch']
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
              ReturnType<(typeof client)['customer-support']['customers']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['customer-support']['customers']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['customer-support']
          .customers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
