import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV0Key() {
  return ['v0'] as const
}

export function getGetV0CustomersCustomerIdCustomColumnsKey(
  params: Parameters<typeof client.v0.customers>[0],
) {
  return ['v0', '/v0/customers/{customerId}/customColumns', params] as const
}

export function useGetV0CustomersCustomerIdCustomColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.customers>['customColumns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0CustomersCustomerIdCustomColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.customers(params).customColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0CustomersCustomerIdCustomColumns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.customers>['customColumns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0CustomersCustomerIdCustomColumnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.customers(params).customColumns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV0CustomersCustomerIdSearchAds360SearchKey() {
  return ['v0', '/v0/customers/{customerId}/searchAds360:search', 'POST'] as const
}

export function usePostV0CustomersCustomerIdSearchAds360Search<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v0.customers>['searchAds360:search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0CustomersCustomerIdSearchAds360SearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v0.customers>['searchAds360:search']['post']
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
              ReturnType<typeof client.v0.customers>['searchAds360:search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v0.customers>['searchAds360:search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v0
          .customers(params)
          ['searchAds360:search'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV0CustomersCustomerIdSearchAds360SearchStreamKey() {
  return ['v0', '/v0/customers/{customerId}/searchAds360:searchStream', 'POST'] as const
}

export function usePostV0CustomersCustomerIdSearchAds360SearchStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0CustomersCustomerIdSearchAds360SearchStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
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
              ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v0
          .customers(params)
          ['searchAds360:searchStream'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV0SearchAds360FieldsSearchKey() {
  return ['v0', '/v0/searchAds360Fields:search', 'POST'] as const
}

export function usePostV0SearchAds360FieldsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v0)['searchAds360Fields:search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v0)['searchAds360Fields:search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[0]
      options?: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0SearchAds360FieldsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v0)['searchAds360Fields:search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[0]
        options?: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[0]
            options?: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0['searchAds360Fields:search'].post(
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

export function getGetV0ResourceNameKey(params: Parameters<typeof client.v0>[0]) {
  return ['v0', '/v0/{resourceName}', params] as const
}

export function useGetV0ResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0ResourceNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0ResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0ResourceNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
