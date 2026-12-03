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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1IndexQueryKey() {
  return ['api', '/api/v1/'] as const
}

export function getApiV1IndexQueryOptions(options?: Parameters<typeof client.api.v1.get>[0]) {
  return {
    queryKey: getApiV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.get({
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

export function getApiV1ComponentstatusesQueryKey() {
  return ['api', '/api/v1/componentstatuses'] as const
}

export function getApiV1ComponentstatusesQueryOptions(
  options?: Parameters<typeof client.api.v1.componentstatuses.get>[0],
) {
  return {
    queryKey: getApiV1ComponentstatusesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.componentstatuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Componentstatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.componentstatuses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ComponentstatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.componentstatuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ComponentstatusesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.componentstatuses.get({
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

export function getApiV1ComponentstatusesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.componentstatuses>[0]>,
) {
  return ['api', '/api/v1/componentstatuses/{name}', toValue(params)] as const
}

export function getApiV1ComponentstatusesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.componentstatuses>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.componentstatuses>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ComponentstatusesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .componentstatuses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ComponentstatusesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.componentstatuses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.componentstatuses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ComponentstatusesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.componentstatuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ComponentstatusesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .componentstatuses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ConfigmapsQueryKey() {
  return ['api', '/api/v1/configmaps'] as const
}

export function getApiV1ConfigmapsQueryOptions(
  options?: Parameters<typeof client.api.v1.configmaps.get>[0],
) {
  return {
    queryKey: getApiV1ConfigmapsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.configmaps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Configmaps<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.configmaps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.configmaps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.configmaps.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.configmaps.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigmapsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.configmaps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigmapsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.configmaps.get({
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

export function getApiV1EndpointsQueryKey() {
  return ['api', '/api/v1/endpoints'] as const
}

export function getApiV1EndpointsQueryOptions(
  options?: Parameters<typeof client.api.v1.endpoints.get>[0],
) {
  return {
    queryKey: getApiV1EndpointsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Endpoints<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.endpoints.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1EndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EndpointsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.endpoints.get({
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

export function getApiV1EventsQueryKey() {
  return ['api', '/api/v1/events'] as const
}

export function getApiV1EventsQueryOptions(
  options?: Parameters<typeof client.api.v1.events.get>[0],
) {
  return {
    queryKey: getApiV1EventsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EventsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.events.get({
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

export function getApiV1LimitrangesQueryKey() {
  return ['api', '/api/v1/limitranges'] as const
}

export function getApiV1LimitrangesQueryOptions(
  options?: Parameters<typeof client.api.v1.limitranges.get>[0],
) {
  return {
    queryKey: getApiV1LimitrangesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.limitranges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Limitranges<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.limitranges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.limitranges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.limitranges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.limitranges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LimitrangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.limitranges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LimitrangesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.limitranges.get({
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

export function getApiV1NamespacesQueryKey(
  options?: Parameters<typeof client.api.v1.namespaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces', keyArgs] as const
}

export function getApiV1NamespacesQueryOptions(
  options?: Parameters<typeof client.api.v1.namespaces.get>[0],
) {
  return {
    queryKey: getApiV1NamespacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Namespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.namespaces.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.namespaces.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NamespacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.namespaces.get({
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

export function getPostApiV1NamespacesMutationKey() {
  return ['api', '/api/v1/namespaces', 'POST'] as const
}

export function getPostApiV1NamespacesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.namespaces.post>[0]
      options?: Parameters<typeof client.api.v1.namespaces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.namespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Namespaces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.namespaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.namespaces.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.namespaces.post>[0]
            options?: Parameters<typeof client.api.v1.namespaces.post>[1]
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
  const mutationDefaults = getPostApiV1NamespacesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceBindingsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/bindings', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceBindingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceBindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .bindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceBindings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['bindings']['post']>[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceBindingsMutationOptions<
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

export function getApiV1NamespacesNamespaceConfigmapsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/configmaps', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespaceConfigmapsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceConfigmapsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .configmaps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceConfigmaps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceConfigmapsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceConfigmapsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .configmaps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceConfigmapsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceConfigmapsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceConfigmapsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .configmaps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['configmaps']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceConfigmapsMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceConfigmapsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceConfigmapsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceConfigmapsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .configmaps.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['configmaps']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceConfigmapsMutationOptions<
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

export function getApiV1NamespacesNamespaceConfigmapsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/configmaps/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceConfigmapsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceConfigmapsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .configmaps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceConfigmapsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceConfigmapsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceConfigmapsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .configmaps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceConfigmapsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceConfigmapsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceConfigmapsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .configmaps(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceConfigmapsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceConfigmapsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceConfigmapsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceConfigmapsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .configmaps(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceConfigmapsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceConfigmapsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/configmaps/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceConfigmapsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceConfigmapsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .configmaps(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceConfigmapsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['configmaps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['configmaps']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceConfigmapsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceEndpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/endpoints', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespaceEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceEndpointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceEndpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceEndpointsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .endpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceEndpointsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['endpoints']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceEndpointsMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceEndpointsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .endpoints.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['endpoints']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceEndpointsMutationOptions<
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

export function getApiV1NamespacesNamespaceEndpointsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/endpoints/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceEndpointsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceEndpointsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .endpoints(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceEndpointsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceEndpointsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceEndpointsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .endpoints(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceEndpointsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceEndpointsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceEndpointsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .endpoints(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceEndpointsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceEndpointsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceEndpointsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceEndpointsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .endpoints(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceEndpointsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceEndpointsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/endpoints/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceEndpointsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceEndpointsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .endpoints(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceEndpointsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['endpoints']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['endpoints']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceEndpointsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/events', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespaceEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceEventsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['post']>[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceEventsMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceEventsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['events']['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceEventsMutationOptions<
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

export function getApiV1NamespacesNamespaceEventsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/events/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceEventsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceEventsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .events(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceEventsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceEventsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceEventsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .events(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceEventsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .events(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceEventsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceEventsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .events(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceEventsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceEventsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/events/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .events(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['events']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['events']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceEventsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceLimitrangesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/limitranges', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespaceLimitrangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceLimitrangesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .limitranges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceLimitranges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceLimitrangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceLimitrangesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .limitranges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceLimitrangesMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceLimitrangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceLimitrangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .limitranges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceLimitranges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['limitranges']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceLimitrangesMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceLimitrangesMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceLimitrangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceLimitrangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .limitranges.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceLimitranges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['limitranges']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceLimitrangesMutationOptions<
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

export function getApiV1NamespacesNamespaceLimitrangesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/limitranges/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceLimitrangesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceLimitrangesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .limitranges(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceLimitrangesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceLimitrangesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceLimitrangesNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .limitranges(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceLimitrangesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceLimitrangesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceLimitrangesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .limitranges(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceLimitrangesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceLimitrangesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceLimitrangesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceLimitrangesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .limitranges(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceLimitrangesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceLimitrangesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/limitranges/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceLimitrangesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceLimitrangesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .limitranges(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceLimitrangesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['limitranges']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['limitranges']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceLimitrangesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePersistentvolumeclaimsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespacePersistentvolumeclaimsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespacePersistentvolumeclaimsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePersistentvolumeclaims<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePersistentvolumeclaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespacePersistentvolumeclaimsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .persistentvolumeclaims.get({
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

export function getPostApiV1NamespacesNamespacePersistentvolumeclaimsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePersistentvolumeclaimsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePersistentvolumeclaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePersistentvolumeclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePersistentvolumeclaimsMutationOptions<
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

export function getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespacePersistentvolumeclaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsMutationOptions<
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

export function getApiV1NamespacesNamespacePersistentvolumeclaimsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePersistentvolumeclaimsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespacePersistentvolumeclaimsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePersistentvolumeclaimsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespacePersistentvolumeclaimsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .persistentvolumeclaims(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['delete']
            >[1]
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
  const mutationDefaults =
    getDeleteApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePersistentvolumeclaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['patch']
            >[1]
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
  const mutationDefaults =
    getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .persistentvolumeclaims(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}/status',
    'PUT',
  ] as const
}

export function getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['status']['put']
            >[1]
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
  const mutationDefaults =
    getPutApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/persistentvolumeclaims/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .persistentvolumeclaims(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['persistentvolumeclaims']
              >['status']['patch']
            >[1]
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
  const mutationDefaults =
    getPatchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/pods', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespacePodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['post']>[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodsMutationOptions<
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

export function getDeleteApiV1NamespacesNamespacePodsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespacePodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespacePodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespacePods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespacePodsMutationOptions<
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

export function getApiV1NamespacesNamespacePodsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePodsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePodsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePodsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePodsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespacePodsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespacePodsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespacePodsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespacePodsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePodsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePodsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePodsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespacePodsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameAttachQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/attach',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameAttachQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsNameAttachQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .attach.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameAttach<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameAttachQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsNameAttachQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .attach.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodsNameAttachMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/attach', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodsNameAttachMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodsNameAttachMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .attach.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePodsNameAttach<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['attach']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodsNameAttachMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodsNameBindingMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/binding', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodsNameBindingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodsNameBindingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .binding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePodsNameBinding<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['binding']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodsNameBindingMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameDynamicQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/dynamic',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameDynamicQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsNameDynamicQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .dynamic.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameDynamic<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameDynamicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsNameDynamicQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .dynamic.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePodsNameDynamicMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/dynamic', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePodsNameDynamicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePodsNameDynamicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .dynamic.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePodsNameDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePodsNameDynamicMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePodsNameDynamicMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/dynamic', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePodsNameDynamicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePodsNameDynamicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .dynamic.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePodsNameDynamic<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['dynamic']['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespacePodsNameDynamicMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameEphemeralcontainersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/ephemeralcontainers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameEphemeralcontainersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['ephemeralcontainers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespacePodsNameEphemeralcontainersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .ephemeralcontainers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameEphemeralcontainers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['pods']
                >['ephemeralcontainers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['pods']
                >['ephemeralcontainers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameEphemeralcontainersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['ephemeralcontainers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespacePodsNameEphemeralcontainersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .ephemeralcontainers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePodsNameEphemeralcontainersMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/ephemeralcontainers', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePodsNameEphemeralcontainersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePodsNameEphemeralcontainersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .ephemeralcontainers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePodsNameEphemeralcontainers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['pods']
                >['ephemeralcontainers']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['pods']
              >['ephemeralcontainers']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['pods']
              >['ephemeralcontainers']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePodsNameEphemeralcontainersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePodsNameEphemeralcontainersMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/ephemeralcontainers', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePodsNameEphemeralcontainersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['pods']
          >['ephemeralcontainers']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePodsNameEphemeralcontainersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .ephemeralcontainers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePodsNameEphemeralcontainers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['pods']
        >['ephemeralcontainers']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['pods']
                >['ephemeralcontainers']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['pods']
              >['ephemeralcontainers']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['pods']
              >['ephemeralcontainers']['patch']
            >[1]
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
  const mutationDefaults =
    getPatchApiV1NamespacesNamespacePodsNameEphemeralcontainersMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodsNameEvictionMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/eviction', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodsNameEvictionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodsNameEvictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .eviction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePodsNameEviction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['eviction']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodsNameEvictionMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameExecQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/exec',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameExecQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsNameExecQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .exec.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameExec<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameExecQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsNameExecQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .exec.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodsNameExecMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/exec', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodsNameExecMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodsNameExecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .exec.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePodsNameExec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['exec']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodsNameExecMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameLogQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/log',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameLogQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsNameLogQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameLog<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameLogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['log']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsNameLogQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .log.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNamePortforwardQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/portforward',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNamePortforwardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespacePodsNamePortforwardQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .portforward.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNamePortforward<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['pods']
                >['portforward']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['pods']
                >['portforward']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNamePortforwardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespacePodsNamePortforwardQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .portforward.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodsNamePortforwardMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/portforward', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodsNamePortforwardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodsNamePortforwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .portforward.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePodsNamePortforward<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['pods']
                >['portforward']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['portforward']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodsNamePortforwardMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameProxyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/proxy',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameProxyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsNameProxyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameProxy<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsNameProxyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .proxy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePodsNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePodsNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePodsNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePodsNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodsNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodsNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodsNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodsNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespacePodsNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespacePodsNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespacePodsNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespacePodsNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsApiV1NamespacesNamespacePodsNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'OPTIONS'] as const
}

export function getOptionsApiV1NamespacesNamespacePodsNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsApiV1NamespacesNamespacePodsNameProxyMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['options']
            >[0]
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
  const mutationDefaults = getOptionsApiV1NamespacesNamespacePodsNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiV1NamespacesNamespacePodsNameProxyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/proxy',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getHeadApiV1NamespacesNamespacePodsNameProxyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
  >[0],
) {
  return {
    queryKey: computed(() => getHeadApiV1NamespacesNamespacePodsNameProxyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiV1NamespacesNamespacePodsNameProxy<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadApiV1NamespacesNamespacePodsNameProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadApiV1NamespacesNamespacePodsNameProxyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .proxy.head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePodsNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePodsNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePodsNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePodsNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespacePodsNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameProxyPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameProxyPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespacePodsNameProxyPathQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameProxyPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameProxyPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespacePodsNameProxyPathQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .proxy(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePodsNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePodsNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodsNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodsNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespacePodsNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespacePodsNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsApiV1NamespacesNamespacePodsNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'OPTIONS'] as const
}

export function getOptionsApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['options']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsApiV1NamespacesNamespacePodsNameProxyPathMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy(toValue(params3))
        .options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['options']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['options']
            >[0]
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
  const mutationDefaults = getOptionsApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiV1NamespacesNamespacePodsNameProxyPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getHeadApiV1NamespacesNamespacePodsNameProxyPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadApiV1NamespacesNamespacePodsNameProxyPathQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiV1NamespacesNamespacePodsNameProxyPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['head']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['head']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadApiV1NamespacesNamespacePodsNameProxyPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadApiV1NamespacesNamespacePodsNameProxyPathQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .proxy(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePodsNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/proxy/{path}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePodsNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .proxy(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePodsNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['proxy']
              >['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespacePodsNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameResizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/resize',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameResizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsNameResizeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .resize.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameResize<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameResizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsNameResizeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .resize.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePodsNameResizeMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/resize', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePodsNameResizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePodsNameResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .resize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePodsNameResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePodsNameResizeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePodsNameResizeMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/resize', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePodsNameResizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePodsNameResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .resize.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePodsNameResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['resize']['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespacePodsNameResizeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodsNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/pods/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodsNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodsNameStatusQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodsNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespacePodsNameStatusQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePodsNameStatusMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/status', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePodsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePodsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePodsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePodsNameStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePodsNameStatusMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/pods/{name}/status', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePodsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePodsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePodsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['pods']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['pods']>['status']['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespacePodsNameStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespacePodtemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespacePodtemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodtemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .podtemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodtemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodtemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespacePodtemplatesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .podtemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespacePodtemplatesMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates', 'POST'] as const
}

export function getPostApiV1NamespacesNamespacePodtemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespacePodtemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .podtemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespacePodtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['podtemplates']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespacePodtemplatesMutationOptions<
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

export function getDeleteApiV1NamespacesNamespacePodtemplatesMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespacePodtemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespacePodtemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .podtemplates.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespacePodtemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['podtemplates']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespacePodtemplatesMutationOptions<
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

export function getApiV1NamespacesNamespacePodtemplatesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/podtemplates/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespacePodtemplatesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespacePodtemplatesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .podtemplates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespacePodtemplatesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespacePodtemplatesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespacePodtemplatesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .podtemplates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespacePodtemplatesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespacePodtemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespacePodtemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .podtemplates(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespacePodtemplatesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespacePodtemplatesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespacePodtemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespacePodtemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .podtemplates(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespacePodtemplatesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespacePodtemplatesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/podtemplates/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespacePodtemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespacePodtemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .podtemplates(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespacePodtemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['podtemplates']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespacePodtemplatesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceReplicationcontrollersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceReplicationcontrollersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceReplicationcontrollersQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceReplicationcontrollers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceReplicationcontrollersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceReplicationcontrollersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .replicationcontrollers.get({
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

export function getPostApiV1NamespacesNamespaceReplicationcontrollersMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceReplicationcontrollersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceReplicationcontrollersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceReplicationcontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceReplicationcontrollersMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceReplicationcontrollersMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceReplicationcontrollersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceReplicationcontrollersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceReplicationcontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceReplicationcontrollersMutationOptions<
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

export function getApiV1NamespacesNamespaceReplicationcontrollersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceReplicationcontrollersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceReplicationcontrollersNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceReplicationcontrollersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceReplicationcontrollersNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceReplicationcontrollersNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .replicationcontrollers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceReplicationcontrollersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceReplicationcontrollersNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceReplicationcontrollersNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceReplicationcontrollersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceReplicationcontrollersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['delete']
            >[1]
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
  const mutationDefaults =
    getDeleteApiV1NamespacesNamespaceReplicationcontrollersNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceReplicationcontrollersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceReplicationcontrollersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['patch']
            >[1]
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
  const mutationDefaults =
    getPatchApiV1NamespacesNamespaceReplicationcontrollersNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceReplicationcontrollersNameScaleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/scale',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceReplicationcontrollersNameScaleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
    >['scale']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceReplicationcontrollersNameScaleQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .scale.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceReplicationcontrollersNameScale<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['scale']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['scale']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceReplicationcontrollersNameScaleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
      >['scale']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceReplicationcontrollersNameScaleQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .replicationcontrollers(toValue(params2))
          .scale.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameScaleMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/scale',
    'PUT',
  ] as const
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceReplicationcontrollersNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .scale.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceReplicationcontrollersNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['scale']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['scale']['put']
            >[1]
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
  const mutationDefaults =
    getPutApiV1NamespacesNamespaceReplicationcontrollersNameScaleMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameScaleMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/scale',
    'PATCH',
  ] as const
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameScaleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['scale']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceReplicationcontrollersNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .scale.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceReplicationcontrollersNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['scale']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['scale']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['scale']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['scale']['patch']
            >[1]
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
  const mutationDefaults =
    getPatchApiV1NamespacesNamespaceReplicationcontrollersNameScaleMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceReplicationcontrollersNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceReplicationcontrollersNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceReplicationcontrollersNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceReplicationcontrollersNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceReplicationcontrollersNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceReplicationcontrollersNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .replicationcontrollers(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameStatusMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/status',
    'PUT',
  ] as const
}

export function getPutApiV1NamespacesNamespaceReplicationcontrollersNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceReplicationcontrollersNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceReplicationcontrollersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['status']['put']
            >[1]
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
  const mutationDefaults =
    getPutApiV1NamespacesNamespaceReplicationcontrollersNameStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameStatusMutationKey() {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/replicationcontrollers/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApiV1NamespacesNamespaceReplicationcontrollersNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceReplicationcontrollersNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceReplicationcontrollersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['replicationcontrollers']
              >['status']['patch']
            >[1]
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
  const mutationDefaults =
    getPatchApiV1NamespacesNamespaceReplicationcontrollersNameStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceResourcequotasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespaceResourcequotasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceResourcequotasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceResourcequotas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceResourcequotasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceResourcequotasQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .resourcequotas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceResourcequotasMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceResourcequotasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceResourcequotasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceResourcequotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceResourcequotasMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceResourcequotasMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceResourcequotasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceResourcequotasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceResourcequotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['resourcequotas']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceResourcequotasMutationOptions<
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

export function getApiV1NamespacesNamespaceResourcequotasNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/resourcequotas/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceResourcequotasNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceResourcequotasNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceResourcequotasName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceResourcequotasNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceResourcequotasNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .resourcequotas(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceResourcequotasNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceResourcequotasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceResourcequotasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceResourcequotasNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceResourcequotasNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceResourcequotasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceResourcequotasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceResourcequotasNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceResourcequotasNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceResourcequotasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceResourcequotasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceResourcequotasName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceResourcequotasNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceResourcequotasNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/resourcequotas/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceResourcequotasNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceResourcequotasNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceResourcequotasNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceResourcequotasNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceResourcequotasNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .resourcequotas(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceResourcequotasNameStatusMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}/status', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceResourcequotasNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceResourcequotasNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceResourcequotasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
              >['status']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceResourcequotasNameStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceResourcequotasNameStatusMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/resourcequotas/{name}/status', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceResourcequotasNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceResourcequotasNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .resourcequotas(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceResourcequotasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['resourcequotas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['resourcequotas']
              >['status']['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceResourcequotasNameStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceSecretsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/secrets', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespaceSecretsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceSecretsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .secrets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceSecretsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .secrets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceSecretsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceSecretsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['post']>[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceSecretsMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceSecretsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceSecretsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .secrets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['secrets']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceSecretsMutationOptions<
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

export function getApiV1NamespacesNamespaceSecretsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/secrets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceSecretsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceSecretsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .secrets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceSecretsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceSecretsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceSecretsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .secrets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceSecretsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceSecretsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceSecretsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .secrets(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceSecretsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceSecretsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceSecretsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceSecretsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .secrets(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceSecretsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceSecretsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/secrets/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceSecretsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceSecretsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .secrets(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceSecretsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['secrets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['secrets']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceSecretsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceServiceaccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/namespaces/{namespace}/serviceaccounts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1NamespacesNamespaceServiceaccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceServiceaccountsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .serviceaccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceServiceaccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceServiceaccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceServiceaccountsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .serviceaccounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceServiceaccountsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceServiceaccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceServiceaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .serviceaccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceServiceaccountsMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceServiceaccountsMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceServiceaccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceServiceaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .serviceaccounts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceServiceaccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceServiceaccountsMutationOptions<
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

export function getApiV1NamespacesNamespaceServiceaccountsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/serviceaccounts/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceServiceaccountsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceServiceaccountsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .serviceaccounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceServiceaccountsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceServiceaccountsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceServiceaccountsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .serviceaccounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceServiceaccountsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceServiceaccountsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceServiceaccountsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .serviceaccounts(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceServiceaccountsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceServiceaccountsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceServiceaccountsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceServiceaccountsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .serviceaccounts(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceServiceaccountsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceServiceaccountsNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceServiceaccountsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceServiceaccountsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .serviceaccounts(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceServiceaccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceServiceaccountsNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceServiceaccountsNameTokenMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/serviceaccounts/{name}/token', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceServiceaccountsNameTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
          >['token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['token']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceServiceaccountsNameTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .serviceaccounts(toValue(params2))
        .token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceServiceaccountsNameToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>['token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
                >['token']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
              >['token']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['serviceaccounts']
              >['token']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceServiceaccountsNameTokenMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/namespaces/{namespace}/services', toValue(params), keyArgs] as const
}

export function getApiV1NamespacesNamespaceServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceServicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceServicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceServicesMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['post']>[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceServicesMutationOptions<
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

export function getDeleteApiV1NamespacesNamespaceServicesMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['services']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.namespaces>['services']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceServicesMutationOptions<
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

export function getApiV1NamespacesNamespaceServicesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/services/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceServicesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceServicesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceServicesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceServicesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNamespaceServicesNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .services(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceServicesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceServicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceServicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceServicesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceServicesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceServicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceServicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceServicesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceServicesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceServicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceServicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceServicesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceServicesNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceServicesNameProxyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/services/{name}/proxy',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceServicesNameProxyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNamespaceServicesNameProxyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceServicesNameProxy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceServicesNameProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceServicesNameProxyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .services(toValue(params2))
          .proxy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceServicesNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceServicesNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceServicesNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceServicesNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceServicesNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceServicesNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['services']
                >['proxy']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsApiV1NamespacesNamespaceServicesNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'OPTIONS'] as const
}

export function getOptionsApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsApiV1NamespacesNamespaceServicesNameProxyMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['services']
                >['proxy']['options']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.namespaces>['services']
              >['proxy']['options']
            >[0]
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
  const mutationDefaults = getOptionsApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiV1NamespacesNamespaceServicesNameProxyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/services/{name}/proxy',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getHeadApiV1NamespacesNamespaceServicesNameProxyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadApiV1NamespacesNamespaceServicesNameProxyQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiV1NamespacesNamespaceServicesNameProxy<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadApiV1NamespacesNamespaceServicesNameProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadApiV1NamespacesNamespaceServicesNameProxyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .services(toValue(params2))
          .proxy.head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceServicesNameProxyMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceServicesNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceServicesNameProxy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['services']
                >['proxy']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceServicesNameProxyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceServicesNameProxyPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1NamespacesNamespaceServicesNameProxyPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceServicesNameProxyPathQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceServicesNameProxyPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceServicesNameProxyPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceServicesNameProxyPathQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .services(toValue(params2))
          .proxy(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceServicesNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceServicesNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NamespacesNamespaceServicesNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'POST'] as const
}

export function getPostApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NamespacesNamespaceServicesNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNamespaceServicesNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNamespaceServicesNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsApiV1NamespacesNamespaceServicesNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'OPTIONS'] as const
}

export function getOptionsApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['options']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsApiV1NamespacesNamespaceServicesNameProxyPathMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy(toValue(params3))
        .options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['options']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['options']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['options']
            >[0]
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
  const mutationDefaults = getOptionsApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiV1NamespacesNamespaceServicesNameProxyPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getHeadApiV1NamespacesNamespaceServicesNameProxyPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>['head']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getHeadApiV1NamespacesNamespaceServicesNameProxyPathQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy(toValue(params3))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiV1NamespacesNamespaceServicesNameProxyPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['head']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['head']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['head']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['head']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadApiV1NamespacesNamespaceServicesNameProxyPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
      >['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHeadApiV1NamespacesNamespaceServicesNameProxyPathQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .services(toValue(params2))
          .proxy(toValue(params3))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceServicesNameProxyPathMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/proxy/{path}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceServicesNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .proxy(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceServicesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['proxy']
              >['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceServicesNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNamespaceServicesNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return [
    'api',
    '/api/v1/namespaces/{namespace}/services/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1NamespacesNamespaceServicesNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1NamespacesNamespaceServicesNameStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNamespaceServicesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNamespaceServicesNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1NamespacesNamespaceServicesNameStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .services(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNamespaceServicesNameStatusMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/status', 'PUT'] as const
}

export function getPutApiV1NamespacesNamespaceServicesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNamespaceServicesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNamespaceServicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NamespacesNamespaceServicesNameStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNamespaceServicesNameStatusMutationKey() {
  return ['api', '/api/v1/namespaces/{namespace}/services/{name}/status', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNamespaceServicesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNamespaceServicesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .services(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNamespaceServicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.namespaces>['services']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.namespaces>['services']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.namespaces>['services']>['status']['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNamespaceServicesNameStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NamespacesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
) {
  return ['api', '/api/v1/namespaces/{name}', toValue(params)] as const
}

export function getApiV1NamespacesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{name}', 'PUT'] as const
}

export function getPutApiV1NamespacesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.namespaces(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['put']>[1]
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
  const mutationDefaults = getPutApiV1NamespacesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NamespacesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NamespacesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NamespacesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.namespaces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1NamespacesNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNameMutationKey() {
  return ['api', '/api/v1/namespaces/{name}', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.namespaces(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNameFinalizeMutationKey() {
  return ['api', '/api/v1/namespaces/{name}/finalize', 'PUT'] as const
}

export function getPutApiV1NamespacesNameFinalizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNameFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .finalize.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNameFinalize<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['finalize']['put']>[1]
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
  const mutationDefaults = getPutApiV1NamespacesNameFinalizeMutationOptions<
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

export function getApiV1NamespacesNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
) {
  return ['api', '/api/v1/namespaces/{name}/status', toValue(params)] as const
}

export function getApiV1NamespacesNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NamespacesNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NamespacesNameStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NamespacesNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NamespacesNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .namespaces(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NamespacesNameStatusMutationKey() {
  return ['api', '/api/v1/namespaces/{name}/status', 'PUT'] as const
}

export function getPutApiV1NamespacesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NamespacesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NamespacesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['put']>[1]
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
  const mutationDefaults = getPutApiV1NamespacesNameStatusMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NamespacesNameStatusMutationKey() {
  return ['api', '/api/v1/namespaces/{name}/status', 'PATCH'] as const
}

export function getPatchApiV1NamespacesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NamespacesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .namespaces(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NamespacesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.namespaces>['status']['patch']>[1]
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
  const mutationDefaults = getPatchApiV1NamespacesNameStatusMutationOptions<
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

export function getApiV1NodesQueryKey(options?: Parameters<typeof client.api.v1.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/nodes', keyArgs] as const
}

export function getApiV1NodesQueryOptions(options?: Parameters<typeof client.api.v1.nodes.get>[0]) {
  return {
    queryKey: getApiV1NodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Nodes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.nodes.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1NodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.nodes.get({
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

export function getPostApiV1NodesMutationKey() {
  return ['api', '/api/v1/nodes', 'POST'] as const
}

export function getPostApiV1NodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.nodes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.nodes.post>[0]
      options?: Parameters<typeof client.api.v1.nodes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.nodes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.nodes.post>[0]
            options?: Parameters<typeof client.api.v1.nodes.post>[1]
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
  const mutationDefaults = getPostApiV1NodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NodesMutationKey() {
  return ['api', '/api/v1/nodes', 'DELETE'] as const
}

export function getDeleteApiV1NodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.nodes.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.nodes.delete>[0]
      options?: Parameters<typeof client.api.v1.nodes.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.nodes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.nodes.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.nodes.delete>[0]
            options?: Parameters<typeof client.api.v1.nodes.delete>[1]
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
  const mutationDefaults = getDeleteApiV1NodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NodesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
) {
  return ['api', '/api/v1/nodes/{name}', toValue(params)] as const
}

export function getApiV1NodesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NodesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NodesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NodesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NodesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NodesNameMutationKey() {
  return ['api', '/api/v1/nodes/{name}', 'PUT'] as const
}

export function getPutApiV1NodesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NodesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['put']>[1]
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
  const mutationDefaults = getPutApiV1NodesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NodesNameMutationKey() {
  return ['api', '/api/v1/nodes/{name}', 'DELETE'] as const
}

export function getDeleteApiV1NodesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NodesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1NodesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NodesNameMutationKey() {
  return ['api', '/api/v1/nodes/{name}', 'PATCH'] as const
}

export function getPatchApiV1NodesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NodesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NodesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1NodesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NodesNameProxyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
) {
  return ['api', '/api/v1/nodes/{name}/proxy', toValue(params)] as const
}

export function getApiV1NodesNameProxyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NodesNameProxyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NodesNameProxy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NodesNameProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NodesNameProxyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .nodes(toValue(params))
          .proxy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NodesNameProxyMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'PUT'] as const
}

export function getPutApiV1NodesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NodesNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).proxy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['put']>[1]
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
  const mutationDefaults = getPutApiV1NodesNameProxyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NodesNameProxyMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'POST'] as const
}

export function getPostApiV1NodesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NodesNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).proxy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['post']>[1]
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
  const mutationDefaults = getPostApiV1NodesNameProxyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NodesNameProxyMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'DELETE'] as const
}

export function getDeleteApiV1NodesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NodesNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).proxy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1NodesNameProxyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsApiV1NodesNameProxyMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'OPTIONS'] as const
}

export function getOptionsApiV1NodesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsApiV1NodesNameProxyMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).proxy.options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>>,
            { error: null }
          >['data'],
          TError,
          { options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['options']>[0] },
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
  const mutationDefaults = getOptionsApiV1NodesNameProxyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiV1NodesNameProxyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
) {
  return ['api', '/api/v1/nodes/{name}/proxy', toValue(params)] as const
}

export function getHeadApiV1NodesNameProxyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadApiV1NodesNameProxyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiV1NodesNameProxy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadApiV1NodesNameProxyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadApiV1NodesNameProxyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .nodes(toValue(params))
          .proxy.head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1NodesNameProxyMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy', 'PATCH'] as const
}

export function getPatchApiV1NodesNameProxyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NodesNameProxyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).proxy.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NodesNameProxy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']['patch']>[1]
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
  const mutationDefaults = getPatchApiV1NodesNameProxyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NodesNameProxyPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
) {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', toValue(params), toValue(params2)] as const
}

export function getApiV1NodesNameProxyPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NodesNameProxyPathQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NodesNameProxyPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NodesNameProxyPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NodesNameProxyPathQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .nodes(toValue(params))
          .proxy(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NodesNameProxyPathMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'PUT'] as const
}

export function getPutApiV1NodesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NodesNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['put']
            >[1]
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
  const mutationDefaults = getPutApiV1NodesNameProxyPathMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NodesNameProxyPathMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'POST'] as const
}

export function getPostApiV1NodesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NodesNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['post']
            >[1]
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
  const mutationDefaults = getPostApiV1NodesNameProxyPathMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NodesNameProxyPathMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'DELETE'] as const
}

export function getDeleteApiV1NodesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NodesNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteApiV1NodesNameProxyPathMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOptionsApiV1NodesNameProxyPathMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'OPTIONS'] as const
}

export function getOptionsApiV1NodesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']>>,
      { error: null }
    >['data'],
    TError,
    {
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']
      >[0]
    },
    TOnMutateResult
  >({
    mutationKey: getOptionsApiV1NodesNameProxyPathMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy(toValue(params2))
        .options(options)
      if (error) throw error
      return data
    },
  })
}

export function useOptionsApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['options']
            >[0]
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
  const mutationDefaults = getOptionsApiV1NodesNameProxyPathMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiV1NodesNameProxyPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
) {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', toValue(params), toValue(params2)] as const
}

export function getHeadApiV1NodesNameProxyPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadApiV1NodesNameProxyPathQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy(toValue(params2))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiV1NodesNameProxyPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadApiV1NodesNameProxyPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadApiV1NodesNameProxyPathQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .nodes(toValue(params))
          .proxy(toValue(params2))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1NodesNameProxyPathMutationKey() {
  return ['api', '/api/v1/nodes/{name}/proxy/{path}', 'PATCH'] as const
}

export function getPatchApiV1NodesNameProxyPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NodesNameProxyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .proxy(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NodesNameProxyPath<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.nodes>['proxy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.nodes>['proxy']>['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1NodesNameProxyPathMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NodesNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
) {
  return ['api', '/api/v1/nodes/{name}/status', toValue(params)] as const
}

export function getApiV1NodesNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NodesNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .nodes(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NodesNameStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NodesNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NodesNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .nodes(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NodesNameStatusMutationKey() {
  return ['api', '/api/v1/nodes/{name}/status', 'PUT'] as const
}

export function getPutApiV1NodesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NodesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NodesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['put']>[1]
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
  const mutationDefaults = getPutApiV1NodesNameStatusMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1NodesNameStatusMutationKey() {
  return ['api', '/api/v1/nodes/{name}/status', 'PATCH'] as const
}

export function getPatchApiV1NodesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1NodesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.nodes(toValue(params)).status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1NodesNameStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.nodes>['status']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.nodes>['status']['patch']>[1]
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
  const mutationDefaults = getPatchApiV1NodesNameStatusMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PersistentvolumeclaimsQueryKey() {
  return ['api', '/api/v1/persistentvolumeclaims'] as const
}

export function getApiV1PersistentvolumeclaimsQueryOptions(
  options?: Parameters<typeof client.api.v1.persistentvolumeclaims.get>[0],
) {
  return {
    queryKey: getApiV1PersistentvolumeclaimsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.persistentvolumeclaims.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Persistentvolumeclaims<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.persistentvolumeclaims.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PersistentvolumeclaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.persistentvolumeclaims.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PersistentvolumeclaimsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.persistentvolumeclaims.get({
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

export function getApiV1PersistentvolumesQueryKey(
  options?: Parameters<typeof client.api.v1.persistentvolumes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/persistentvolumes', keyArgs] as const
}

export function getApiV1PersistentvolumesQueryOptions(
  options?: Parameters<typeof client.api.v1.persistentvolumes.get>[0],
) {
  return {
    queryKey: getApiV1PersistentvolumesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.persistentvolumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Persistentvolumes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.persistentvolumes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PersistentvolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.persistentvolumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PersistentvolumesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.persistentvolumes.get({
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

export function getPostApiV1PersistentvolumesMutationKey() {
  return ['api', '/api/v1/persistentvolumes', 'POST'] as const
}

export function getPostApiV1PersistentvolumesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.persistentvolumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.persistentvolumes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.persistentvolumes.post>[0]
      options?: Parameters<typeof client.api.v1.persistentvolumes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PersistentvolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.persistentvolumes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Persistentvolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.persistentvolumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.persistentvolumes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.persistentvolumes.post>[0]
            options?: Parameters<typeof client.api.v1.persistentvolumes.post>[1]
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
  const mutationDefaults = getPostApiV1PersistentvolumesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1PersistentvolumesMutationKey() {
  return ['api', '/api/v1/persistentvolumes', 'DELETE'] as const
}

export function getDeleteApiV1PersistentvolumesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.persistentvolumes.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.persistentvolumes.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.persistentvolumes.delete>[0]
      options?: Parameters<typeof client.api.v1.persistentvolumes.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PersistentvolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.persistentvolumes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1Persistentvolumes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.persistentvolumes.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.persistentvolumes.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.persistentvolumes.delete>[0]
            options?: Parameters<typeof client.api.v1.persistentvolumes.delete>[1]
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
  const mutationDefaults = getDeleteApiV1PersistentvolumesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PersistentvolumesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
) {
  return ['api', '/api/v1/persistentvolumes/{name}', toValue(params)] as const
}

export function getApiV1PersistentvolumesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PersistentvolumesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .persistentvolumes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PersistentvolumesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PersistentvolumesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PersistentvolumesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .persistentvolumes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1PersistentvolumesNameMutationKey() {
  return ['api', '/api/v1/persistentvolumes/{name}', 'PUT'] as const
}

export function getPutApiV1PersistentvolumesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PersistentvolumesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .persistentvolumes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['put']>[1]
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
  const mutationDefaults = getPutApiV1PersistentvolumesNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1PersistentvolumesNameMutationKey() {
  return ['api', '/api/v1/persistentvolumes/{name}', 'DELETE'] as const
}

export function getDeleteApiV1PersistentvolumesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PersistentvolumesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .persistentvolumes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1PersistentvolumesNameMutationOptions<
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

export function getPatchApiV1PersistentvolumesNameMutationKey() {
  return ['api', '/api/v1/persistentvolumes/{name}', 'PATCH'] as const
}

export function getPatchApiV1PersistentvolumesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1PersistentvolumesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .persistentvolumes(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1PersistentvolumesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1PersistentvolumesNameMutationOptions<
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

export function getApiV1PersistentvolumesNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
) {
  return ['api', '/api/v1/persistentvolumes/{name}/status', toValue(params)] as const
}

export function getApiV1PersistentvolumesNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PersistentvolumesNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .persistentvolumes(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PersistentvolumesNameStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PersistentvolumesNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PersistentvolumesNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .persistentvolumes(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1PersistentvolumesNameStatusMutationKey() {
  return ['api', '/api/v1/persistentvolumes/{name}/status', 'PUT'] as const
}

export function getPutApiV1PersistentvolumesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PersistentvolumesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .persistentvolumes(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PersistentvolumesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.persistentvolumes>['status']['put']
            >[1]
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
  const mutationDefaults = getPutApiV1PersistentvolumesNameStatusMutationOptions<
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

export function getPatchApiV1PersistentvolumesNameStatusMutationKey() {
  return ['api', '/api/v1/persistentvolumes/{name}/status', 'PATCH'] as const
}

export function getPatchApiV1PersistentvolumesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1PersistentvolumesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .persistentvolumes(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1PersistentvolumesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.persistentvolumes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.persistentvolumes>['status']['patch']
            >[1]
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
  const mutationDefaults = getPatchApiV1PersistentvolumesNameStatusMutationOptions<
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

export function getApiV1PodsQueryKey() {
  return ['api', '/api/v1/pods'] as const
}

export function getApiV1PodsQueryOptions(options?: Parameters<typeof client.api.v1.pods.get>[0]) {
  return {
    queryKey: getApiV1PodsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.pods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Pods<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.pods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.pods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.pods.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.pods.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1PodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.pods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PodsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.pods.get({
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

export function getApiV1PodtemplatesQueryKey() {
  return ['api', '/api/v1/podtemplates'] as const
}

export function getApiV1PodtemplatesQueryOptions(
  options?: Parameters<typeof client.api.v1.podtemplates.get>[0],
) {
  return {
    queryKey: getApiV1PodtemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.podtemplates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Podtemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.podtemplates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PodtemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.podtemplates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PodtemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.podtemplates.get({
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

export function getApiV1ReplicationcontrollersQueryKey() {
  return ['api', '/api/v1/replicationcontrollers'] as const
}

export function getApiV1ReplicationcontrollersQueryOptions(
  options?: Parameters<typeof client.api.v1.replicationcontrollers.get>[0],
) {
  return {
    queryKey: getApiV1ReplicationcontrollersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.replicationcontrollers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Replicationcontrollers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.replicationcontrollers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ReplicationcontrollersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.replicationcontrollers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ReplicationcontrollersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.replicationcontrollers.get({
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

export function getApiV1ResourcequotasQueryKey() {
  return ['api', '/api/v1/resourcequotas'] as const
}

export function getApiV1ResourcequotasQueryOptions(
  options?: Parameters<typeof client.api.v1.resourcequotas.get>[0],
) {
  return {
    queryKey: getApiV1ResourcequotasQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.resourcequotas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Resourcequotas<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.resourcequotas.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ResourcequotasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.resourcequotas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ResourcequotasQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.resourcequotas.get({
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

export function getApiV1SecretsQueryKey() {
  return ['api', '/api/v1/secrets'] as const
}

export function getApiV1SecretsQueryOptions(
  options?: Parameters<typeof client.api.v1.secrets.get>[0],
) {
  return {
    queryKey: getApiV1SecretsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Secrets<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.secrets.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1SecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SecretsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.secrets.get({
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

export function getApiV1ServiceaccountsQueryKey() {
  return ['api', '/api/v1/serviceaccounts'] as const
}

export function getApiV1ServiceaccountsQueryOptions(
  options?: Parameters<typeof client.api.v1.serviceaccounts.get>[0],
) {
  return {
    queryKey: getApiV1ServiceaccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.serviceaccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Serviceaccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.serviceaccounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ServiceaccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.serviceaccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ServiceaccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.serviceaccounts.get({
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

export function getApiV1ServicesQueryKey() {
  return ['api', '/api/v1/services'] as const
}

export function getApiV1ServicesQueryOptions(
  options?: Parameters<typeof client.api.v1.services.get>[0],
) {
  return {
    queryKey: getApiV1ServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Services<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.services.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.services.get({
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

export function getApiV1WatchConfigmapsQueryKey() {
  return ['api', '/api/v1/watch/configmaps'] as const
}

export function getApiV1WatchConfigmapsQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.configmaps.get>[0],
) {
  return {
    queryKey: getApiV1WatchConfigmapsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.configmaps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchConfigmaps<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.configmaps.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchConfigmapsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.configmaps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchConfigmapsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.configmaps.get({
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

export function getApiV1WatchEndpointsQueryKey() {
  return ['api', '/api/v1/watch/endpoints'] as const
}

export function getApiV1WatchEndpointsQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.endpoints.get>[0],
) {
  return {
    queryKey: getApiV1WatchEndpointsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.endpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.endpoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.endpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchEndpointsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.endpoints.get({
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

export function getApiV1WatchEventsQueryKey() {
  return ['api', '/api/v1/watch/events'] as const
}

export function getApiV1WatchEventsQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.events.get>[0],
) {
  return {
    queryKey: getApiV1WatchEventsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchEventsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.events.get({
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

export function getApiV1WatchLimitrangesQueryKey() {
  return ['api', '/api/v1/watch/limitranges'] as const
}

export function getApiV1WatchLimitrangesQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.limitranges.get>[0],
) {
  return {
    queryKey: getApiV1WatchLimitrangesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.limitranges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchLimitranges<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.limitranges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchLimitrangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.limitranges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchLimitrangesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.limitranges.get({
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

export function getApiV1WatchNamespacesQueryKey() {
  return ['api', '/api/v1/watch/namespaces'] as const
}

export function getApiV1WatchNamespacesQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.namespaces.get>[0],
) {
  return {
    queryKey: getApiV1WatchNamespacesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.namespaces.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchNamespacesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.namespaces.get({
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

export function getApiV1WatchNamespacesNamespaceConfigmapsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/configmaps', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespaceConfigmapsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceConfigmapsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .configmaps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceConfigmaps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceConfigmapsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceConfigmapsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .configmaps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceConfigmapsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/configmaps/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceConfigmapsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespaceConfigmapsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .configmaps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceConfigmapsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceConfigmapsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['configmaps']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceConfigmapsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .configmaps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceEndpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/endpoints', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespaceEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceEndpointsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .endpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceEndpoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceEndpointsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .endpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceEndpointsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/endpoints/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceEndpointsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespaceEndpointsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .endpoints(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceEndpointsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceEndpointsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['endpoints']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceEndpointsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .endpoints(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/events', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespaceEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceEventsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceEventsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceEventsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/events/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceEventsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceEventsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .events(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceEventsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['events']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceEventsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['events']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceEventsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .events(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceLimitrangesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/limitranges', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespaceLimitrangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceLimitrangesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .limitranges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceLimitranges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceLimitrangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceLimitrangesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .limitranges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceLimitrangesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/limitranges/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceLimitrangesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespaceLimitrangesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .limitranges(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceLimitrangesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceLimitrangesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['limitranges']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceLimitrangesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .limitranges(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespacePersistentvolumeclaimsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/persistentvolumeclaims',
    toValue(params),
  ] as const
}

export function getApiV1WatchNamespacesNamespacePersistentvolumeclaimsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespacePersistentvolumeclaimsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .persistentvolumeclaims.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespacePersistentvolumeclaims<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespacePersistentvolumeclaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespacePersistentvolumeclaimsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .persistentvolumeclaims.get({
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

export function getApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/persistentvolumeclaims/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .persistentvolumeclaims(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespacePersistentvolumeclaimsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['persistentvolumeclaims']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .persistentvolumeclaims(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespacePodsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/pods', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespacePodsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespacePodsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .pods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespacePods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespacePodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespacePodsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .pods.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespacePodsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/pods/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespacePodsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespacePodsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .pods(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespacePodsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespacePodsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['pods']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespacePodsNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .pods(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespacePodtemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/podtemplates', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespacePodtemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespacePodtemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .podtemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespacePodtemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespacePodtemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespacePodtemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .podtemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespacePodtemplatesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/podtemplates/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespacePodtemplatesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespacePodtemplatesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .podtemplates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespacePodtemplatesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespacePodtemplatesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['podtemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespacePodtemplatesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .podtemplates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceReplicationcontrollersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/replicationcontrollers',
    toValue(params),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceReplicationcontrollersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespaceReplicationcontrollersQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .replicationcontrollers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceReplicationcontrollers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceReplicationcontrollersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceReplicationcontrollersQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .replicationcontrollers.get({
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

export function getApiV1WatchNamespacesNamespaceReplicationcontrollersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/replicationcontrollers/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceReplicationcontrollersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespaceReplicationcontrollersNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .replicationcontrollers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceReplicationcontrollersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceReplicationcontrollersNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['replicationcontrollers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceReplicationcontrollersNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .replicationcontrollers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceResourcequotasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/resourcequotas', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespaceResourcequotasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceResourcequotasQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .resourcequotas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceResourcequotas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceResourcequotasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceResourcequotasQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .resourcequotas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceResourcequotasNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/resourcequotas/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceResourcequotasNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespaceResourcequotasNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .resourcequotas(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceResourcequotasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceResourcequotasNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['resourcequotas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceResourcequotasNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .resourcequotas(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceSecretsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/secrets', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespaceSecretsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceSecretsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .secrets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceSecretsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .secrets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceSecretsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/secrets/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceSecretsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceSecretsNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .secrets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceSecretsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceSecretsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['secrets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceSecretsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .secrets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceServiceaccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/serviceaccounts', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespaceServiceaccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceServiceaccountsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .serviceaccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceServiceaccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceServiceaccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceServiceaccountsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .serviceaccounts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceServiceaccountsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/serviceaccounts/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceServiceaccountsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1WatchNamespacesNamespaceServiceaccountsNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .serviceaccounts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceServiceaccountsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceServiceaccountsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['serviceaccounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceServiceaccountsNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .serviceaccounts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{namespace}/services', toValue(params)] as const
}

export function getApiV1WatchNamespacesNamespaceServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceServicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNamespaceServicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNamespaceServicesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/watch/namespaces/{namespace}/services/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1WatchNamespacesNamespaceServicesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNamespaceServicesNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .services(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesNamespaceServicesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['services']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNamespaceServicesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['services']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1WatchNamespacesNamespaceServicesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .services(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNamespacesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
) {
  return ['api', '/api/v1/watch/namespaces/{name}', toValue(params)] as const
}

export function getApiV1WatchNamespacesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNamespacesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .namespaces(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNamespacesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.namespaces>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNamespacesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.namespaces>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNamespacesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .namespaces(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchNodesQueryKey() {
  return ['api', '/api/v1/watch/nodes'] as const
}

export function getApiV1WatchNodesQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.nodes.get>[0],
) {
  return {
    queryKey: getApiV1WatchNodesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.nodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchNodesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.nodes.get({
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

export function getApiV1WatchNodesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.nodes>[0]>,
) {
  return ['api', '/api/v1/watch/nodes/{name}', toValue(params)] as const
}

export function getApiV1WatchNodesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchNodesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchNodesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchNodesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchNodesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchPersistentvolumeclaimsQueryKey() {
  return ['api', '/api/v1/watch/persistentvolumeclaims'] as const
}

export function getApiV1WatchPersistentvolumeclaimsQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.persistentvolumeclaims.get>[0],
) {
  return {
    queryKey: getApiV1WatchPersistentvolumeclaimsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.persistentvolumeclaims.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchPersistentvolumeclaims<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumeclaims.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchPersistentvolumeclaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.persistentvolumeclaims.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchPersistentvolumeclaimsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.persistentvolumeclaims.get({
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

export function getApiV1WatchPersistentvolumesQueryKey() {
  return ['api', '/api/v1/watch/persistentvolumes'] as const
}

export function getApiV1WatchPersistentvolumesQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.persistentvolumes.get>[0],
) {
  return {
    queryKey: getApiV1WatchPersistentvolumesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.persistentvolumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchPersistentvolumes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.persistentvolumes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchPersistentvolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.persistentvolumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchPersistentvolumesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.persistentvolumes.get({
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

export function getApiV1WatchPersistentvolumesNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.persistentvolumes>[0]>,
) {
  return ['api', '/api/v1/watch/persistentvolumes/{name}', toValue(params)] as const
}

export function getApiV1WatchPersistentvolumesNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.persistentvolumes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchPersistentvolumesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch
        .persistentvolumes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchPersistentvolumesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watch.persistentvolumes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchPersistentvolumesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watch.persistentvolumes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchPersistentvolumesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch
          .persistentvolumes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchPodsQueryKey() {
  return ['api', '/api/v1/watch/pods'] as const
}

export function getApiV1WatchPodsQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.pods.get>[0],
) {
  return {
    queryKey: getApiV1WatchPodsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.pods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchPods<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.pods.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchPodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.pods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchPodsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.pods.get({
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

export function getApiV1WatchPodtemplatesQueryKey() {
  return ['api', '/api/v1/watch/podtemplates'] as const
}

export function getApiV1WatchPodtemplatesQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.podtemplates.get>[0],
) {
  return {
    queryKey: getApiV1WatchPodtemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.podtemplates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchPodtemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.podtemplates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchPodtemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.podtemplates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchPodtemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.podtemplates.get({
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

export function getApiV1WatchReplicationcontrollersQueryKey() {
  return ['api', '/api/v1/watch/replicationcontrollers'] as const
}

export function getApiV1WatchReplicationcontrollersQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.replicationcontrollers.get>[0],
) {
  return {
    queryKey: getApiV1WatchReplicationcontrollersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.replicationcontrollers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchReplicationcontrollers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.replicationcontrollers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchReplicationcontrollersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.replicationcontrollers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchReplicationcontrollersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.replicationcontrollers.get({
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

export function getApiV1WatchResourcequotasQueryKey() {
  return ['api', '/api/v1/watch/resourcequotas'] as const
}

export function getApiV1WatchResourcequotasQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.resourcequotas.get>[0],
) {
  return {
    queryKey: getApiV1WatchResourcequotasQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.resourcequotas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchResourcequotas<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.resourcequotas.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchResourcequotasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.resourcequotas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchResourcequotasQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.resourcequotas.get({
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

export function getApiV1WatchSecretsQueryKey() {
  return ['api', '/api/v1/watch/secrets'] as const
}

export function getApiV1WatchSecretsQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.secrets.get>[0],
) {
  return {
    queryKey: getApiV1WatchSecretsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchSecrets<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.secrets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchSecretsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.secrets.get({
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

export function getApiV1WatchServiceaccountsQueryKey() {
  return ['api', '/api/v1/watch/serviceaccounts'] as const
}

export function getApiV1WatchServiceaccountsQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.serviceaccounts.get>[0],
) {
  return {
    queryKey: getApiV1WatchServiceaccountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.serviceaccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchServiceaccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.serviceaccounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchServiceaccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.serviceaccounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchServiceaccountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.serviceaccounts.get({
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

export function getApiV1WatchServicesQueryKey() {
  return ['api', '/api/v1/watch/services'] as const
}

export function getApiV1WatchServicesQueryOptions(
  options?: Parameters<typeof client.api.v1.watch.services.get>[0],
) {
  return {
    queryKey: getApiV1WatchServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watch.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WatchServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.watch.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.watch.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.watch.services.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.watch.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WatchServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watch.services.get({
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
