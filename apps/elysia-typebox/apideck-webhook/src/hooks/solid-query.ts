import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getWebhookKey() {
  return ['webhook'] as const
}

export function getWebhookLogsQueryKey(options: Parameters<typeof client.webhook.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook', '/webhook/logs', keyArgs] as const
}

export function getWebhookLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.logs.get>>['error'], null>,
>(options: Parameters<typeof client.webhook.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookLogsQueryKey>
  >({
    queryKey: getWebhookLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhook.logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebhookLogs<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.logs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebhookLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhook.logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebhookLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWebhookWIdServiceIdMutationKey() {
  return ['webhook', '/webhook/w/{id}/{serviceId}', 'POST'] as const
}

export function getPostWebhookWIdServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.w>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhook.w>[0],
  params2: Parameters<ReturnType<typeof client.webhook.w>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.w>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookWIdServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook.w(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookWIdServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.w>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhook.w>[0],
  params2: () => Parameters<ReturnType<typeof client.webhook.w>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.w>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.webhook.w>>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookWIdServiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebhookWebhooksQueryKey(
  options: Parameters<typeof client.webhook.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook', '/webhook/webhooks', keyArgs] as const
}

export function getWebhookWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.get>>['error'], null>,
>(options: Parameters<typeof client.webhook.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookWebhooksQueryKey>
  >({
    queryKey: getWebhookWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhook.webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWebhookWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWebhookWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhook.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebhookWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostWebhookWebhooksMutationKey() {
  return ['webhook', '/webhook/webhooks', 'POST'] as const
}

export function getPostWebhookWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhook.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhook.webhooks.post>[0]
      options: Parameters<typeof client.webhook.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhook.webhooks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.webhook.webhooks.post>[0]
            options: Parameters<typeof client.webhook.webhooks.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getWebhookWebhooksIdQueryKey(
  params: Parameters<typeof client.webhook.webhooks>[0],
) {
  return ['webhook', '/webhook/webhooks/{id}', params] as const
}

export function getWebhookWebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  options: Parameters<ReturnType<typeof client.webhook.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookWebhooksIdQueryKey>
  >({
    queryKey: getWebhookWebhooksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhook
        .webhooks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWebhookWebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webhook.webhooks>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWebhookWebhooksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.webhook.webhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebhookWebhooksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteWebhookWebhooksIdMutationKey() {
  return ['webhook', '/webhook/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteWebhookWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhook.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhookWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteWebhookWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhook.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.webhook.webhooks>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhookWebhooksIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchWebhookWebhooksIdMutationKey() {
  return ['webhook', '/webhook/webhooks/{id}', 'PATCH'] as const
}

export function getPatchWebhookWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhook.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[0]
      options: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebhookWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchWebhookWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhook.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[0]
            options: Parameters<ReturnType<typeof client.webhook.webhooks>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWebhookWebhooksIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhookWebhooksIdExecuteServiceIdMutationKey() {
  return ['webhook', '/webhook/webhooks/{id}/execute/{serviceId}', 'POST'] as const
}

export function getPostWebhookWebhooksIdExecuteServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhook.webhooks>['execute']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookWebhooksIdExecuteServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook
        .webhooks(params)
        .execute(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookWebhooksIdExecuteServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhook.webhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.webhook.webhooks>['execute']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webhook.webhooks>['execute']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookWebhooksIdExecuteServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhookWebhooksIdXServiceIdMutationKey() {
  return ['webhook', '/webhook/webhooks/{id}/x/{serviceId}', 'POST'] as const
}

export function getPostWebhookWebhooksIdXServiceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhook.webhooks>[0],
  params2: Parameters<ReturnType<typeof client.webhook.webhooks>['x']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookWebhooksIdXServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook.webhooks(params).x(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookWebhooksIdXServiceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhook.webhooks>[0],
  params2: () => Parameters<ReturnType<typeof client.webhook.webhooks>['x']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookWebhooksIdXServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
