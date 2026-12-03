import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getGetOcsV2PhpAppsWebhookListenersApiV1WebhooksKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks', keyArgs] as const
}

export function useGetOcsV2PhpAppsWebhookListenersApiV1Webhooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsWebhookListenersApiV1WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.webhook_listeners.api.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsWebhookListenersApiV1Webhooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsWebhookListenersApiV1WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.webhook_listeners.api.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsWebhookListenersApiV1WebhooksKey() {
  return ['ocs', '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks', 'POST'] as const
}

export function usePostOcsV2PhpAppsWebhookListenersApiV1Webhooks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsWebhookListenersApiV1WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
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
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.webhook_listeners.api.v1.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsWebhookListenersApiV1WebhooksIdKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}', params] as const
}

export function useGetOcsV2PhpAppsWebhookListenersApiV1WebhooksId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsWebhookListenersApiV1WebhooksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.webhook_listeners.api.v1
          .webhooks(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsWebhookListenersApiV1WebhooksId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsWebhookListenersApiV1WebhooksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ocs['v2.php'].apps.webhook_listeners.api.v1
          .webhooks(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsWebhookListenersApiV1WebhooksIdKey() {
  return ['ocs', '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}', 'POST'] as const
}

export function usePostOcsV2PhpAppsWebhookListenersApiV1WebhooksId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsWebhookListenersApiV1WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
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
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.webhook_listeners.api.v1
          .webhooks(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsWebhookListenersApiV1WebhooksIdKey() {
  return ['ocs', '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsWebhookListenersApiV1WebhooksId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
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
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsWebhookListenersApiV1WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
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
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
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
                (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.webhook_listeners.api.v1
          .webhooks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppidKey() {
  return [
    'ocs',
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/byappid/{appid}',
    'DELETE',
  ] as const
}

export function useDeleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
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
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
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
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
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
                (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['webhook_listeners']['api']['v1']['webhooks']['byappid']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.webhook_listeners.api.v1.webhooks
          .byappid(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
