import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getV1IntegrationsWebhooksQueryOptions(
  options?: Parameters<typeof client.v1.integrations.webhooks.get>[0],
) {
  return {
    queryKey: getV1IntegrationsWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.integrations.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1IntegrationsWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.integrations.webhooks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IntegrationsWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.integrations.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1IntegrationsWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.integrations.webhooks.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostV1IntegrationsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.integrations.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1IntegrationsWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.integrations.webhooks>[0]>) {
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
      const { data, error } = await client.v1.integrations
        .webhooks(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IntegrationsWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.integrations.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1IntegrationsWebhooksIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4DomainsQueryKey(options?: Parameters<typeof client.v4.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains', keyArgs] as const
}

export function getV4DomainsQueryOptions(options?: Parameters<typeof client.v4.domains.get>[0]) {
  return {
    queryKey: getV4DomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV4Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v4.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v4.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v4.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getV4DomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4DomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.domains.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4DomainsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.domains>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/{name}', toValue(params), keyArgs] as const
}

export function getV4DomainsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getV4DomainsNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4DomainsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4DomainsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV4DomainsNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
