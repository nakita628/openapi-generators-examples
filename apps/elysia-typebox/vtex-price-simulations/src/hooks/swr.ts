import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getVKey() {
  return ['_v'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getPostVCustomPricesRulesKey() {
  return ['_v', '/_v/custom-prices/rules', 'POST'] as const
}

export function usePostVCustomPricesRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['rules']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client._v)['custom-prices']['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[0]
      options: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVCustomPricesRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client._v)['custom-prices']['rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[0]
        options: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[0]
            options: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client._v['custom-prices'].rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVCustomPricesRulesPriceAssociationIdKey(
  params: Parameters<(typeof client._v)['custom-prices']['rules']>[0],
) {
  return ['_v', '/_v/custom-prices/rules/{priceAssociationId}', params] as const
}

export function useGetVCustomPricesRulesPriceAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client._v)['custom-prices']['rules']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCustomPricesRulesPriceAssociationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v['custom-prices'].rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVCustomPricesRulesPriceAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client._v)['custom-prices']['rules']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCustomPricesRulesPriceAssociationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v['custom-prices'].rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVCustomPricesRulesPriceAssociationIdKey() {
  return ['_v', '/_v/custom-prices/rules/{priceAssociationId}', 'PUT'] as const
}

export function usePutVCustomPricesRulesPriceAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client._v)['custom-prices']['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[0]
        options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVCustomPricesRulesPriceAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[0]
        options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[0]
            options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client._v['custom-prices']
          .rules(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVCustomPricesRulesPriceAssociationIdKey() {
  return ['_v', '/_v/custom-prices/rules/{priceAssociationId}', 'DELETE'] as const
}

export function useDeleteVCustomPricesRulesPriceAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client._v)['custom-prices']['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVCustomPricesRulesPriceAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>[0]
            options: Parameters<
              ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client._v['custom-prices']
          .rules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVCustomPricesSessionSchemaKey() {
  return ['_v', '/_v/custom-prices/session/schema'] as const
}

export function useGetVCustomPricesSessionSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCustomPricesSessionSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v['custom-prices'].session.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVCustomPricesSessionSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCustomPricesSessionSchemaKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v['custom-prices'].session.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVCustomPricesSessionSchemaKey() {
  return ['_v', '/_v/custom-prices/session/schema', 'POST'] as const
}

export function usePostVCustomPricesSessionSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[0]
      options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVCustomPricesSessionSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[0]
        options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[0]
            options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client._v['custom-prices'].session.schema.post(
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

export function getPostSessionsIndexKey() {
  return ['sessions', '/sessions/', 'POST'] as const
}

export function usePostSessionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options: Parameters<typeof client.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sessions.post>[0]
        options: Parameters<typeof client.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sessions.post>[0]
            options: Parameters<typeof client.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
