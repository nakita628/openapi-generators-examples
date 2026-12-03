import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEventsKey() {
  return ['events'] as const
}

export function getGetEvents202609EventDefinitionsKey(
  options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/2026-09/event-definitions', keyArgs] as const
}

export function useGetEvents202609EventDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvents202609EventDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.events['2026-09']['event-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents202609EventDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvents202609EventDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.events['2026-09']['event-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEvents202609EventDefinitionsKey() {
  return ['events', '/events/2026-09/event-definitions', 'POST'] as const
}

export function usePostEvents202609EventDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvents202609EventDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[0]
        options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[0]
            options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09']['event-definitions'].post(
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

export function getGetEvents202609EventDefinitionsEventNameKey(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
) {
  return ['events', '/events/2026-09/event-definitions/{eventName}', params] as const
}

export function useGetEvents202609EventDefinitionsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvents202609EventDefinitionsEventNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events['2026-09']
          ['event-definitions'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEvents202609EventDefinitionsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEvents202609EventDefinitionsEventNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events['2026-09']
          ['event-definitions'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEvents202609EventDefinitionsEventNameKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}', 'DELETE'] as const
}

export function useDeleteEvents202609EventDefinitionsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEvents202609EventDefinitionsEventNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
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
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09']
          ['event-definitions'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEvents202609EventDefinitionsEventNameKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}', 'PATCH'] as const
}

export function usePatchEvents202609EventDefinitionsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvents202609EventDefinitionsEventNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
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
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09']
          ['event-definitions'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEvents202609EventDefinitionsEventNamePropertyKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}/property', 'POST'] as const
}

export function usePostEvents202609EventDefinitionsEventNameProperty<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvents202609EventDefinitionsEventNamePropertyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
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
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09']
          ['event-definitions'](params)
          .property.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameKey() {
  return [
    'events',
    '/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
    'DELETE',
  ] as const
}

export function useDeleteEvents202609EventDefinitionsEventNamePropertyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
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
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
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
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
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
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09']
          ['event-definitions'](params)
          .property(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameKey() {
  return [
    'events',
    '/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
    'PATCH',
  ] as const
}

export function usePatchEvents202609EventDefinitionsEventNamePropertyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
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
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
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
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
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
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09']
          ['event-definitions'](params)
          .property(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEvents202609SendBatchKey() {
  return ['events', '/events/2026-09/send/batch', 'POST'] as const
}

export function usePostEvents202609SendBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvents202609SendBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
        options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
            options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09'].send.batch.post(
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
