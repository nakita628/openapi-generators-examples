import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getWebhookKey() {
  return ['webhook'] as const
}

export function getGetWebhookLogsKey(options: Parameters<typeof client.webhook.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook', '/webhook/logs', keyArgs] as const
}

export function useGetWebhookLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.logs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webhook.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.logs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webhook.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhookWIdServiceIdKey() {
  return ['webhook', '/webhook/w/{id}/{serviceId}', 'POST'] as const
}

export function usePostWebhookWIdServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.w>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook.w>[0],
  params2: Parameters<ReturnType<typeof client.webhook.w>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.w>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookWIdServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.w>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook.w(params)(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhookWebhooksKey(
  options: Parameters<typeof client.webhook.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook', '/webhook/webhooks', keyArgs] as const
}

export function useGetWebhookWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webhook.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webhook.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhookWebhooksKey() {
  return ['webhook', '/webhook/webhooks', 'POST'] as const
}

export function usePostWebhookWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhook.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhook.webhooks.post>[0]
      options: Parameters<typeof client.webhook.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhook.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhook.webhooks.post>[0]
        options: Parameters<typeof client.webhook.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhook.webhooks.post>[0]
            options: Parameters<typeof client.webhook.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhookWebhooksIdKey(params: Parameters<typeof client.webhook.webhooks>[0]) {
  return ['webhook', '/webhook/webhooks/{id}', params] as const
}

export function useGetWebhookWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.webhook.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookWebhooksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.webhook.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookWebhooksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhook.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWebhookWebhooksIdKey() {
  return ['webhook', '/webhook/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteWebhookWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhookWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWebhookWebhooksIdKey() {
  return ['webhook', '/webhook/webhooks/{id}', 'PATCH'] as const
}

export function usePatchWebhookWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[0]
        options: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWebhookWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[0]
        options: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[0]
            options: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook.webhooks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhookWebhooksIdExecuteServiceIdKey() {
  return ['webhook', '/webhook/webhooks/{id}/execute/{serviceId}', 'POST'] as const
}

export function usePostWebhookWebhooksIdExecuteServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhook.webhooks>['execute']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookWebhooksIdExecuteServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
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
              ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook
          .webhooks(params)
          .execute(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhookWebhooksIdXServiceIdKey() {
  return ['webhook', '/webhook/webhooks/{id}/x/{serviceId}', 'POST'] as const
}

export function usePostWebhookWebhooksIdXServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhook.webhooks>['x']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookWebhooksIdXServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.webhook
          .webhooks(params)
          .x(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
