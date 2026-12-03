import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1NotificationsWebhooksKey(
  options?: Parameters<typeof client.v1.notifications.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/notifications/webhooks', keyArgs] as const
}

export function useGetV1NotificationsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.notifications.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NotificationsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.notifications.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.notifications.webhooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1NotificationsWebhooksKey() {
  return ['v1', '/v1/notifications/webhooks', 'POST'] as const
}

export function usePostV1NotificationsWebhooks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.notifications.webhooks.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.notifications.webhooks.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.notifications.webhooks.post>[0]
      options?: Parameters<typeof client.v1.notifications.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotificationsWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.notifications.webhooks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.notifications.webhooks.post>[0]
        options?: Parameters<typeof client.v1.notifications.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.notifications.webhooks.post>[0]
            options?: Parameters<typeof client.v1.notifications.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1NotificationsWebhooksWebhookIdKey(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
) {
  return ['v1', '/v1/notifications/webhooks/{webhook_id}', params] as const
}

export function useGetV1NotificationsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NotificationsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1NotificationsWebhooksWebhookIdKey() {
  return ['v1', '/v1/notifications/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDeleteV1NotificationsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1NotificationsWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications
          .webhooks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1NotificationsWebhooksWebhookIdKey() {
  return ['v1', '/v1/notifications/webhooks/{webhook_id}', 'PATCH'] as const
}

export function usePatchV1NotificationsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1NotificationsWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.notifications.webhooks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications
          .webhooks(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1NotificationsWebhooksWebhookIdEventTypesKey(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
) {
  return ['v1', '/v1/notifications/webhooks/{webhook_id}/event-types', params] as const
}

export function useGetV1NotificationsWebhooksWebhookIdEventTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksWebhookIdEventTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications
          .webhooks(params)
          ['event-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NotificationsWebhooksWebhookIdEventTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.notifications.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksWebhookIdEventTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.notifications.webhooks>['event-types']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications
          .webhooks(params)
          ['event-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1NotificationsWebhooksLookupKey() {
  return ['v1', '/v1/notifications/webhooks-lookup'] as const
}

export function useGetV1NotificationsWebhooksLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksLookupKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications['webhooks-lookup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NotificationsWebhooksLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksLookupKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications['webhooks-lookup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1NotificationsWebhooksLookupKey() {
  return ['v1', '/v1/notifications/webhooks-lookup', 'POST'] as const
}

export function usePostV1NotificationsWebhooksLookup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[0]
      options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotificationsWebhooksLookupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[0]
        options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[0]
            options?: Parameters<(typeof client.v1.notifications)['webhooks-lookup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications['webhooks-lookup'].post(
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

export function getGetV1NotificationsWebhooksLookupWebhookLookupIdKey(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
) {
  return ['v1', '/v1/notifications/webhooks-lookup/{webhook_lookup_id}', params] as const
}

export function useGetV1NotificationsWebhooksLookupWebhookLookupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksLookupWebhookLookupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.notifications['webhooks-lookup'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NotificationsWebhooksLookupWebhookLookupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksLookupWebhookLookupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.notifications['webhooks-lookup'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1NotificationsWebhooksLookupWebhookLookupIdKey() {
  return ['v1', '/v1/notifications/webhooks-lookup/{webhook_lookup_id}', 'DELETE'] as const
}

export function useDeleteV1NotificationsWebhooksLookupWebhookLookupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-lookup']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1NotificationsWebhooksLookupWebhookLookupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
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
              ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.notifications)['webhooks-lookup']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications['webhooks-lookup'](params).delete(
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

export function getPostV1NotificationsVerifyWebhookSignatureKey() {
  return ['v1', '/v1/notifications/verify-webhook-signature', 'POST'] as const
}

export function usePostV1NotificationsVerifyWebhookSignature<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.notifications)['verify-webhook-signature']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['verify-webhook-signature']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.notifications)['verify-webhook-signature']['post']>[0]
      options?: Parameters<(typeof client.v1.notifications)['verify-webhook-signature']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotificationsVerifyWebhookSignatureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['verify-webhook-signature']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.notifications)['verify-webhook-signature']['post']>[0]
        options?: Parameters<
          (typeof client.v1.notifications)['verify-webhook-signature']['post']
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
              (typeof client.v1.notifications)['verify-webhook-signature']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.notifications)['verify-webhook-signature']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications['verify-webhook-signature'].post(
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

export function getGetV1NotificationsWebhooksEventTypesKey() {
  return ['v1', '/v1/notifications/webhooks-event-types'] as const
}

export function useGetV1NotificationsWebhooksEventTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.notifications)['webhooks-event-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksEventTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.notifications['webhooks-event-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NotificationsWebhooksEventTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.notifications)['webhooks-event-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksEventTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-event-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.notifications['webhooks-event-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1NotificationsWebhooksEventsKey(
  options?: Parameters<(typeof client.v1.notifications)['webhooks-events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/notifications/webhooks-events', keyArgs] as const
}

export function useGetV1NotificationsWebhooksEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.notifications)['webhooks-events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications['webhooks-events'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NotificationsWebhooksEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.notifications)['webhooks-events']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['webhooks-events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.notifications['webhooks-events'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1NotificationsWebhooksEventsEventIdKey(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
) {
  return ['v1', '/v1/notifications/webhooks-events/{event_id}', params] as const
}

export function useGetV1NotificationsWebhooksEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksEventsEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.notifications['webhooks-events'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1NotificationsWebhooksEventsEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1NotificationsWebhooksEventsEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.notifications['webhooks-events'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1NotificationsWebhooksEventsEventIdResendKey() {
  return ['v1', '/v1/notifications/webhooks-events/{event_id}/resend', 'POST'] as const
}

export function usePostV1NotificationsWebhooksEventsEventIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.notifications)['webhooks-events']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotificationsWebhooksEventsEventIdResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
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
              ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.notifications)['webhooks-events']>['resend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications['webhooks-events'](
          params,
        ).resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1NotificationsSimulateEventKey() {
  return ['v1', '/v1/notifications/simulate-event', 'POST'] as const
}

export function usePostV1NotificationsSimulateEvent<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.notifications)['simulate-event']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.notifications)['simulate-event']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[0]
      options?: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotificationsSimulateEventKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.notifications)['simulate-event']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[0]
        options?: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[0]
            options?: Parameters<(typeof client.v1.notifications)['simulate-event']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications['simulate-event'].post(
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
