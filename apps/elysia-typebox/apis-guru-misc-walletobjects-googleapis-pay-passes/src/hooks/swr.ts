import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getWalletobjectsKey() {
  return ['walletobjects'] as const
}

export function getGetWalletobjectsV1EventTicketClassKey(
  options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/eventTicketClass', keyArgs] as const
}

export function useGetWalletobjectsV1EventTicketClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1EventTicketClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.eventTicketClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1EventTicketClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1EventTicketClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.eventTicketClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1EventTicketClassKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketClass', 'POST'] as const
}

export function usePostWalletobjectsV1EventTicketClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1EventTicketClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketClass.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.eventTicketClass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.eventTicketClass.post(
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

export function getGetWalletobjectsV1EventTicketClassResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/eventTicketClass/{resourceId}', params] as const
}

export function useGetWalletobjectsV1EventTicketClassResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1EventTicketClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1EventTicketClassResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1EventTicketClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1EventTicketClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketClass/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1EventTicketClassResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1EventTicketClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.eventTicketClass>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketClass(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1EventTicketClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketClass/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1EventTicketClassResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1EventTicketClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']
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
              ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.eventTicketClass>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketClass(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1EventTicketClassResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/eventTicketClass/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1EventTicketClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1EventTicketClassResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.eventTicketClass>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketClass(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1EventTicketObjectKey(
  options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/eventTicketObject', keyArgs] as const
}

export function useGetWalletobjectsV1EventTicketObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1EventTicketObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.eventTicketObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1EventTicketObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1EventTicketObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.eventTicketObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1EventTicketObjectKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketObject', 'POST'] as const
}

export function usePostWalletobjectsV1EventTicketObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1EventTicketObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.eventTicketObject.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.eventTicketObject.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.eventTicketObject.post(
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

export function getGetWalletobjectsV1EventTicketObjectResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/eventTicketObject/{resourceId}', params] as const
}

export function useGetWalletobjectsV1EventTicketObjectResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1EventTicketObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1EventTicketObjectResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1EventTicketObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1EventTicketObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketObject/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1EventTicketObjectResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1EventTicketObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.eventTicketObject>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketObject(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1EventTicketObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/eventTicketObject/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1EventTicketObjectResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1EventTicketObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']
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
              ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.eventTicketObject>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketObject(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1EventTicketObjectResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/eventTicketObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1EventTicketObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1EventTicketObjectResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.eventTicketObject>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketObject(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/eventTicketObject/{resourceId}/modifyLinkedOfferObjects',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjects<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.walletobjects.v1.eventTicketObject
        >['modifyLinkedOfferObjects']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.eventTicketObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.walletobjects.v1.eventTicketObject
            >['modifyLinkedOfferObjects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.walletobjects.v1.eventTicketObject
          >['modifyLinkedOfferObjects']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.walletobjects.v1.eventTicketObject
          >['modifyLinkedOfferObjects']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.walletobjects.v1.eventTicketObject
            >['modifyLinkedOfferObjects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.walletobjects.v1.eventTicketObject
          >['modifyLinkedOfferObjects']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.walletobjects.v1.eventTicketObject
          >['modifyLinkedOfferObjects']['post']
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
                typeof client.walletobjects.v1.eventTicketObject
              >['modifyLinkedOfferObjects']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.walletobjects.v1.eventTicketObject
              >['modifyLinkedOfferObjects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .eventTicketObject(params)
          .modifyLinkedOfferObjects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1FlightClassKey(
  options?: Parameters<typeof client.walletobjects.v1.flightClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/flightClass', keyArgs] as const
}

export function useGetWalletobjectsV1FlightClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.flightClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1FlightClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.flightClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1FlightClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.flightClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1FlightClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.flightClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1FlightClassKey() {
  return ['walletobjects', '/walletobjects/v1/flightClass', 'POST'] as const
}

export function usePostWalletobjectsV1FlightClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.flightClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.flightClass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1FlightClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.flightClass.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.flightClass.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.flightClass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.flightClass.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.flightClass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.flightClass.post(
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

export function getGetWalletobjectsV1FlightClassResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/flightClass/{resourceId}', params] as const
}

export function useGetWalletobjectsV1FlightClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1FlightClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.flightClass(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1FlightClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1FlightClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.flightClass(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1FlightClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/flightClass/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1FlightClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1FlightClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .flightClass(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1FlightClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/flightClass/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1FlightClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1FlightClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightClass>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .flightClass(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1FlightClassResourceIdAddMessageKey() {
  return ['walletobjects', '/walletobjects/v1/flightClass/{resourceId}/addMessage', 'POST'] as const
}

export function usePostWalletobjectsV1FlightClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1FlightClassResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.flightClass>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .flightClass(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1FlightObjectKey(
  options?: Parameters<typeof client.walletobjects.v1.flightObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/flightObject', keyArgs] as const
}

export function useGetWalletobjectsV1FlightObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.flightObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1FlightObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.flightObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1FlightObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.flightObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1FlightObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.flightObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1FlightObjectKey() {
  return ['walletobjects', '/walletobjects/v1/flightObject', 'POST'] as const
}

export function usePostWalletobjectsV1FlightObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.flightObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.flightObject.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1FlightObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.flightObject.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.flightObject.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.flightObject.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.flightObject.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.flightObject.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.flightObject.post(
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

export function getGetWalletobjectsV1FlightObjectResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/flightObject/{resourceId}', params] as const
}

export function useGetWalletobjectsV1FlightObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1FlightObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .flightObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1FlightObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1FlightObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .flightObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1FlightObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/flightObject/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1FlightObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1FlightObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .flightObject(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1FlightObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/flightObject/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1FlightObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1FlightObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.flightObject>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.flightObject>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .flightObject(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1FlightObjectResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/flightObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1FlightObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.flightObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1FlightObjectResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.flightObject>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .flightObject(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1GenericClassKey(
  options?: Parameters<typeof client.walletobjects.v1.genericClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/genericClass', keyArgs] as const
}

export function useGetWalletobjectsV1GenericClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.genericClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GenericClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.genericClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1GenericClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.genericClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GenericClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.genericClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1GenericClassKey() {
  return ['walletobjects', '/walletobjects/v1/genericClass', 'POST'] as const
}

export function usePostWalletobjectsV1GenericClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.genericClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.genericClass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1GenericClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.genericClass.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.genericClass.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.genericClass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.genericClass.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.genericClass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.genericClass.post(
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

export function getGetWalletobjectsV1GenericClassResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/genericClass/{resourceId}', params] as const
}

export function useGetWalletobjectsV1GenericClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GenericClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .genericClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1GenericClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GenericClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .genericClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1GenericClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/genericClass/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1GenericClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1GenericClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .genericClass(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1GenericClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/genericClass/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1GenericClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1GenericClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.genericClass>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.genericClass>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .genericClass(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1GenericObjectKey(
  options?: Parameters<typeof client.walletobjects.v1.genericObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/genericObject', keyArgs] as const
}

export function useGetWalletobjectsV1GenericObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.genericObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GenericObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.genericObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1GenericObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.genericObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GenericObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.genericObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1GenericObjectKey() {
  return ['walletobjects', '/walletobjects/v1/genericObject', 'POST'] as const
}

export function usePostWalletobjectsV1GenericObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.genericObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.genericObject.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1GenericObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.genericObject.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.genericObject.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.genericObject.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.genericObject.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.genericObject.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.genericObject.post(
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

export function getGetWalletobjectsV1GenericObjectResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/genericObject/{resourceId}', params] as const
}

export function useGetWalletobjectsV1GenericObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GenericObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .genericObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1GenericObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GenericObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .genericObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1GenericObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/genericObject/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1GenericObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1GenericObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .genericObject(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1GenericObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/genericObject/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1GenericObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.genericObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1GenericObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.genericObject>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.genericObject>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .genericObject(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1GiftCardClassKey(
  options?: Parameters<typeof client.walletobjects.v1.giftCardClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/giftCardClass', keyArgs] as const
}

export function useGetWalletobjectsV1GiftCardClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.giftCardClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GiftCardClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.giftCardClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1GiftCardClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.giftCardClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GiftCardClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.giftCardClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1GiftCardClassKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardClass', 'POST'] as const
}

export function usePostWalletobjectsV1GiftCardClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1GiftCardClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.giftCardClass.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.giftCardClass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.giftCardClass.post(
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

export function getGetWalletobjectsV1GiftCardClassResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/giftCardClass/{resourceId}', params] as const
}

export function useGetWalletobjectsV1GiftCardClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GiftCardClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .giftCardClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1GiftCardClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GiftCardClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .giftCardClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1GiftCardClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardClass/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1GiftCardClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1GiftCardClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .giftCardClass(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1GiftCardClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardClass/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1GiftCardClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1GiftCardClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.giftCardClass>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .giftCardClass(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1GiftCardClassResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/giftCardClass/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1GiftCardClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1GiftCardClassResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.giftCardClass>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .giftCardClass(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1GiftCardObjectKey(
  options?: Parameters<typeof client.walletobjects.v1.giftCardObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/giftCardObject', keyArgs] as const
}

export function useGetWalletobjectsV1GiftCardObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.giftCardObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GiftCardObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.giftCardObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1GiftCardObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.giftCardObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GiftCardObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.giftCardObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1GiftCardObjectKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardObject', 'POST'] as const
}

export function usePostWalletobjectsV1GiftCardObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1GiftCardObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.giftCardObject.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.giftCardObject.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.giftCardObject.post(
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

export function getGetWalletobjectsV1GiftCardObjectResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/giftCardObject/{resourceId}', params] as const
}

export function useGetWalletobjectsV1GiftCardObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GiftCardObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .giftCardObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1GiftCardObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1GiftCardObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .giftCardObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1GiftCardObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardObject/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1GiftCardObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1GiftCardObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.giftCardObject>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .giftCardObject(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1GiftCardObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/giftCardObject/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1GiftCardObjectResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1GiftCardObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.giftCardObject>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .giftCardObject(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1GiftCardObjectResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/giftCardObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1GiftCardObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.giftCardObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1GiftCardObjectResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.giftCardObject>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .giftCardObject(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1IssuerKey() {
  return ['walletobjects', '/walletobjects/v1/issuer'] as const
}

export function useGetWalletobjectsV1Issuer<
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.issuer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1IssuerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.issuer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1Issuer<
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.issuer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1IssuerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.issuer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.issuer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1IssuerKey() {
  return ['walletobjects', '/walletobjects/v1/issuer', 'POST'] as const
}

export function usePostWalletobjectsV1Issuer<
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.issuer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.issuer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.issuer.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.issuer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1IssuerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.issuer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.issuer.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.issuer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.issuer.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.issuer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.issuer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1IssuerResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
) {
  return ['walletobjects', '/walletobjects/v1/issuer/{resourceId}', params] as const
}

export function useGetWalletobjectsV1IssuerResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1IssuerResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.issuer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1IssuerResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1IssuerResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.issuer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1IssuerResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/issuer/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1IssuerResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1IssuerResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .issuer(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1IssuerResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/issuer/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1IssuerResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.issuer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1IssuerResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.issuer>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .issuer(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1JwtKey() {
  return ['walletobjects', '/walletobjects/v1/jwt', 'POST'] as const
}

export function usePostWalletobjectsV1Jwt<
  TError = Exclude<Awaited<ReturnType<typeof client.walletobjects.v1.jwt.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.walletobjects.v1.jwt.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.jwt.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.jwt.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1JwtKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.jwt.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.jwt.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.jwt.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.jwt.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.jwt.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.jwt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1LoyaltyClassKey(
  options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/loyaltyClass', keyArgs] as const
}

export function useGetWalletobjectsV1LoyaltyClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1LoyaltyClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.loyaltyClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1LoyaltyClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1LoyaltyClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.loyaltyClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1LoyaltyClassKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyClass', 'POST'] as const
}

export function usePostWalletobjectsV1LoyaltyClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1LoyaltyClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyClass.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.loyaltyClass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.loyaltyClass.post(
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

export function getGetWalletobjectsV1LoyaltyClassResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/loyaltyClass/{resourceId}', params] as const
}

export function useGetWalletobjectsV1LoyaltyClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1LoyaltyClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1LoyaltyClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1LoyaltyClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1LoyaltyClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyClass/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1LoyaltyClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1LoyaltyClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyClass(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1LoyaltyClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyClass/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1LoyaltyClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1LoyaltyClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.loyaltyClass>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyClass(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1LoyaltyClassResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/loyaltyClass/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1LoyaltyClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1LoyaltyClassResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.loyaltyClass>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyClass(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1LoyaltyObjectKey(
  options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/loyaltyObject', keyArgs] as const
}

export function useGetWalletobjectsV1LoyaltyObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1LoyaltyObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.loyaltyObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1LoyaltyObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1LoyaltyObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.loyaltyObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1LoyaltyObjectKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyObject', 'POST'] as const
}

export function usePostWalletobjectsV1LoyaltyObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1LoyaltyObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.loyaltyObject.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.loyaltyObject.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.loyaltyObject.post(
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

export function getGetWalletobjectsV1LoyaltyObjectResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/loyaltyObject/{resourceId}', params] as const
}

export function useGetWalletobjectsV1LoyaltyObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1LoyaltyObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1LoyaltyObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1LoyaltyObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1LoyaltyObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyObject/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1LoyaltyObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1LoyaltyObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyObject(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1LoyaltyObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/loyaltyObject/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1LoyaltyObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1LoyaltyObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.loyaltyObject>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyObject(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1LoyaltyObjectResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/loyaltyObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1LoyaltyObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1LoyaltyObjectResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.loyaltyObject>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyObject(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/loyaltyObject/{resourceId}/modifyLinkedOfferObjects',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjects<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.walletobjects.v1.loyaltyObject>['modifyLinkedOfferObjects']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.loyaltyObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.walletobjects.v1.loyaltyObject
            >['modifyLinkedOfferObjects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.walletobjects.v1.loyaltyObject
          >['modifyLinkedOfferObjects']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.walletobjects.v1.loyaltyObject
          >['modifyLinkedOfferObjects']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.walletobjects.v1.loyaltyObject
            >['modifyLinkedOfferObjects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.walletobjects.v1.loyaltyObject
          >['modifyLinkedOfferObjects']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.walletobjects.v1.loyaltyObject
          >['modifyLinkedOfferObjects']['post']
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
                typeof client.walletobjects.v1.loyaltyObject
              >['modifyLinkedOfferObjects']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.walletobjects.v1.loyaltyObject
              >['modifyLinkedOfferObjects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .loyaltyObject(params)
          .modifyLinkedOfferObjects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1OfferClassKey(
  options?: Parameters<typeof client.walletobjects.v1.offerClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/offerClass', keyArgs] as const
}

export function useGetWalletobjectsV1OfferClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.offerClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1OfferClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.offerClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1OfferClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.offerClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1OfferClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.offerClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1OfferClassKey() {
  return ['walletobjects', '/walletobjects/v1/offerClass', 'POST'] as const
}

export function usePostWalletobjectsV1OfferClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.offerClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.offerClass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1OfferClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.offerClass.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.offerClass.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.offerClass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.offerClass.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.offerClass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.offerClass.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1OfferClassResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/offerClass/{resourceId}', params] as const
}

export function useGetWalletobjectsV1OfferClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1OfferClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.offerClass(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1OfferClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1OfferClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.offerClass(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1OfferClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/offerClass/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1OfferClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1OfferClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .offerClass(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1OfferClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/offerClass/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1OfferClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1OfferClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerClass>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .offerClass(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1OfferClassResourceIdAddMessageKey() {
  return ['walletobjects', '/walletobjects/v1/offerClass/{resourceId}/addMessage', 'POST'] as const
}

export function usePostWalletobjectsV1OfferClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1OfferClassResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.offerClass>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .offerClass(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1OfferObjectKey(
  options?: Parameters<typeof client.walletobjects.v1.offerObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/offerObject', keyArgs] as const
}

export function useGetWalletobjectsV1OfferObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.offerObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1OfferObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.offerObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1OfferObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.offerObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1OfferObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.offerObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1OfferObjectKey() {
  return ['walletobjects', '/walletobjects/v1/offerObject', 'POST'] as const
}

export function usePostWalletobjectsV1OfferObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.offerObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.offerObject.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1OfferObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.offerObject.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.offerObject.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.offerObject.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.offerObject.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.offerObject.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.offerObject.post(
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

export function getGetWalletobjectsV1OfferObjectResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/offerObject/{resourceId}', params] as const
}

export function useGetWalletobjectsV1OfferObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1OfferObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.offerObject(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1OfferObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1OfferObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.offerObject(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1OfferObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/offerObject/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1OfferObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1OfferObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .offerObject(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1OfferObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/offerObject/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1OfferObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1OfferObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.offerObject>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .offerObject(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1OfferObjectResourceIdAddMessageKey() {
  return ['walletobjects', '/walletobjects/v1/offerObject/{resourceId}/addMessage', 'POST'] as const
}

export function usePostWalletobjectsV1OfferObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.offerObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1OfferObjectResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.offerObject>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .offerObject(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1PermissionsResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
) {
  return ['walletobjects', '/walletobjects/v1/permissions/{resourceId}', params] as const
}

export function useGetWalletobjectsV1PermissionsResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1PermissionsResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1PermissionsResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1PermissionsResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1PermissionsResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/permissions/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1PermissionsResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1PermissionsResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.permissions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.permissions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .permissions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1PrivateContentUploadPrivateDataKey() {
  return ['walletobjects', '/walletobjects/v1/privateContent/uploadPrivateData', 'POST'] as const
}

export function usePostWalletobjectsV1PrivateContentUploadPrivateData<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1PrivateContentUploadPrivateDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.privateContent.uploadPrivateData.post>[0]
        options?: Parameters<
          typeof client.walletobjects.v1.privateContent.uploadPrivateData.post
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
              typeof client.walletobjects.v1.privateContent.uploadPrivateData.post
            >[0]
            options?: Parameters<
              typeof client.walletobjects.v1.privateContent.uploadPrivateData.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.privateContent.uploadPrivateData.post(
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

export function getPostWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/privateContent/{issuerId}/uploadPrivateImage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1PrivateContentIssuerIdUploadPrivateImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.privateContent>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.privateContent>['uploadPrivateImage']['post']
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
                typeof client.walletobjects.v1.privateContent
              >['uploadPrivateImage']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.walletobjects.v1.privateContent
              >['uploadPrivateImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .privateContent(params)
          .uploadPrivateImage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1SmartTapKey() {
  return ['walletobjects', '/walletobjects/v1/smartTap', 'POST'] as const
}

export function usePostWalletobjectsV1SmartTap<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.smartTap.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.smartTap.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.smartTap.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.smartTap.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1SmartTapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.smartTap.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.smartTap.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.smartTap.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.smartTap.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.smartTap.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.smartTap.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1TransitClassKey(
  options?: Parameters<typeof client.walletobjects.v1.transitClass.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/transitClass', keyArgs] as const
}

export function useGetWalletobjectsV1TransitClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.transitClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1TransitClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.transitClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1TransitClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.transitClass.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1TransitClassKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.transitClass.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1TransitClassKey() {
  return ['walletobjects', '/walletobjects/v1/transitClass', 'POST'] as const
}

export function usePostWalletobjectsV1TransitClass<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.transitClass.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.transitClass.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1TransitClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.transitClass.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.transitClass.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.transitClass.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.transitClass.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.transitClass.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.transitClass.post(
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

export function getGetWalletobjectsV1TransitClassResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
) {
  return ['walletobjects', '/walletobjects/v1/transitClass/{resourceId}', params] as const
}

export function useGetWalletobjectsV1TransitClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1TransitClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .transitClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1TransitClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1TransitClassResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .transitClass(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1TransitClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/transitClass/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1TransitClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1TransitClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .transitClass(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1TransitClassResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/transitClass/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1TransitClassResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1TransitClassResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.transitClass>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.transitClass>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .transitClass(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1TransitClassResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/transitClass/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1TransitClassResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitClass>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1TransitClassResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.transitClass>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .transitClass(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWalletobjectsV1TransitObjectKey(
  options?: Parameters<typeof client.walletobjects.v1.transitObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['walletobjects', '/walletobjects/v1/transitObject', keyArgs] as const
}

export function useGetWalletobjectsV1TransitObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.transitObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1TransitObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.transitObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1TransitObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.walletobjects.v1.transitObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1TransitObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1.transitObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWalletobjectsV1TransitObjectKey() {
  return ['walletobjects', '/walletobjects/v1/transitObject', 'POST'] as const
}

export function usePostWalletobjectsV1TransitObject<
  TError = Exclude<
    Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.walletobjects.v1.transitObject.post>[0]
      options?: Parameters<typeof client.walletobjects.v1.transitObject.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1TransitObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.walletobjects.v1.transitObject.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.walletobjects.v1.transitObject.post>[0]
        options?: Parameters<typeof client.walletobjects.v1.transitObject.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.walletobjects.v1.transitObject.post>[0]
            options?: Parameters<typeof client.walletobjects.v1.transitObject.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1.transitObject.post(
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

export function getGetWalletobjectsV1TransitObjectResourceIdKey(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
) {
  return ['walletobjects', '/walletobjects/v1/transitObject/{resourceId}', params] as const
}

export function useGetWalletobjectsV1TransitObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1TransitObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .transitObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWalletobjectsV1TransitObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWalletobjectsV1TransitObjectResourceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.walletobjects.v1
          .transitObject(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWalletobjectsV1TransitObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/transitObject/{resourceId}', 'PUT'] as const
}

export function usePutWalletobjectsV1TransitObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWalletobjectsV1TransitObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[0]
            options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .transitObject(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWalletobjectsV1TransitObjectResourceIdKey() {
  return ['walletobjects', '/walletobjects/v1/transitObject/{resourceId}', 'PATCH'] as const
}

export function usePatchWalletobjectsV1TransitObjectResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWalletobjectsV1TransitObjectResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.walletobjects.v1.transitObject>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.transitObject>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .transitObject(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWalletobjectsV1TransitObjectResourceIdAddMessageKey() {
  return [
    'walletobjects',
    '/walletobjects/v1/transitObject/{resourceId}/addMessage',
    'POST',
  ] as const
}

export function usePostWalletobjectsV1TransitObjectResourceIdAddMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.walletobjects.v1.transitObject>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWalletobjectsV1TransitObjectResourceIdAddMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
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
              ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.walletobjects.v1.transitObject>['addMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.walletobjects.v1
          .transitObject(params)
          .addMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
