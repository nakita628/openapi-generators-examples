import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectWebhookLogs<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.logs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhook.logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhook.logs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebhookLogsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostWebhookWIdServiceId<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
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
  })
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

export function injectWebhookWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhook.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhook.webhooks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebhookWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostWebhookWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhook.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhook.webhooks.post>[0]
          options: Parameters<typeof client.webhook.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectWebhookWebhooksId<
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
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookWebhooksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.webhook.webhooks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWebhookWebhooksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteWebhookWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhook.webhooks>[0],
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhookWebhooksIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchWebhookWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhook.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhook.webhooks>[0],
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWebhookWebhooksIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostWebhookWebhooksIdExecuteServiceId<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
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
  })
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

export function injectPostWebhookWebhooksIdXServiceId<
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
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.webhook.webhooks>['x']>['post']>>,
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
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
  })
}
