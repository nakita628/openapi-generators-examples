import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV4Key() {
  return ['v4'] as const
}

export function getV1IntegrationsWebhooksQueryKey(
  options?: Parameters<typeof client.v1.integrations.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/webhooks', keyArgs] as const
}

export function getV1IntegrationsWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.integrations.webhooks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IntegrationsWebhooksQueryKey>
  >({
    queryKey: getV1IntegrationsWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.integrations.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1IntegrationsWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1IntegrationsWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.integrations.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1IntegrationsWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1IntegrationsWebhooksMutationKey() {
  return ['v1', '/v1/integrations/webhooks', 'POST'] as const
}

export function getPostV1IntegrationsWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.integrations.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.integrations.webhooks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.integrations.webhooks.post>[0]
      options?: Parameters<typeof client.v1.integrations.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IntegrationsWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.integrations.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1IntegrationsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.integrations.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.integrations.webhooks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.integrations.webhooks.post>[0]
            options?: Parameters<typeof client.v1.integrations.webhooks.post>[1]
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
    const mutationDefaults = getPostV1IntegrationsWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1IntegrationsWebhooksIdMutationKey() {
  return ['v1', '/v1/integrations/webhooks/:id', 'DELETE'] as const
}

export function getDeleteV1IntegrationsWebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.integrations.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.integrations.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.integrations.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.integrations.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IntegrationsWebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.integrations.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1IntegrationsWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.integrations.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.integrations.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.integrations.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.integrations.webhooks>['delete']>[1]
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
    const mutationDefaults = getDeleteV1IntegrationsWebhooksIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV4DomainsQueryKey(options?: Parameters<typeof client.v4.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains', keyArgs] as const
}

export function getV4DomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4DomainsQueryKey>
  >({
    queryKey: getV4DomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV4Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v4.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v4.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV4DomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.domains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV4DomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV4DomainsNameQueryKey(
  params: Parameters<typeof client.v4.domains>[0],
  options?: Parameters<ReturnType<typeof client.v4.domains>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/{name}', params, keyArgs] as const
}

export function getV4DomainsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.domains>[0],
  options?: Parameters<ReturnType<typeof client.v4.domains>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4DomainsNameQueryKey>
  >({
    queryKey: getV4DomainsNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV4DomainsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v4.domains>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV4DomainsNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.domains>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV4DomainsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
