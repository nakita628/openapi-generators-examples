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

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}', toValue(params), keyArgs] as const
}

export function getV1beta1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'DELETE'] as const
}

export function getDeleteV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['delete']>[1]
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
  const mutationDefaults = getDeleteV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1beta1NameMutationKey() {
  return ['v1beta1', '/v1beta1/{name}', 'PATCH'] as const
}

export function getPatchV1beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['patch']>[1]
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
  const mutationDefaults = getPatchV1beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta1NameLastOperationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['last_operation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{name}/last_operation', toValue(params), keyArgs] as const
}

export function getV1beta1NameLastOperationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['last_operation']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1NameLastOperationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .last_operation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1NameLastOperation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['last_operation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['last_operation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['last_operation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['last_operation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1NameLastOperationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['last_operation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1NameLastOperationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .last_operation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ParentBindingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['bindings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/bindings', toValue(params), keyArgs] as const
}

export function getV1beta1ParentBindingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['bindings']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentBindingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .bindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ParentBindings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['bindings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['bindings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['bindings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['bindings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentBindingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['bindings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentBindingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .bindings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1beta1ParentBrokersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['brokers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/brokers', toValue(params), keyArgs] as const
}

export function getV1beta1ParentBrokersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['brokers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentBrokersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .brokers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ParentBrokers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['brokers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['brokers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['brokers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['brokers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentBrokersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['brokers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentBrokersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .brokers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1beta1ParentBrokersMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/brokers', 'POST'] as const
}

export function getPostV1beta1ParentBrokersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['brokers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1>['brokers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1>['brokers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1>['brokers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1ParentBrokersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1(toValue(params)).brokers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1ParentBrokers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['brokers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['brokers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1>['brokers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1>['brokers']['post']>[1]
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
  const mutationDefaults = getPostV1beta1ParentBrokersMutationOptions<TError, TOnMutateResult>(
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

export function getV1beta1ParentInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/instances', toValue(params), keyArgs] as const
}

export function getV1beta1ParentInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ParentInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentInstancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1beta1ParentServiceBindingsBindingIdMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/service_bindings/{binding_id}', 'PUT'] as const
}

export function getPutV1beta1ParentServiceBindingsBindingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1>['service_bindings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1>['service_bindings']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1beta1>['service_bindings']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1beta1>['service_bindings']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1beta1>['service_bindings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1beta1ParentServiceBindingsBindingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .service_bindings(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1beta1ParentServiceBindingsBindingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1>['service_bindings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1beta1>['service_bindings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1beta1>['service_bindings']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1beta1>['service_bindings']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1beta1>['service_bindings']>['put']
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
  const mutationDefaults = getPutV1beta1ParentServiceBindingsBindingIdMutationOptions<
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

export function getV1beta1ParentV2CatalogQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['v2']['catalog']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/{parent}/v2/catalog', toValue(params), keyArgs] as const
}

export function getV1beta1ParentV2CatalogQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1>['v2']['catalog']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1ParentV2CatalogQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .v2.catalog.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1ParentV2Catalog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['v2']['catalog']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1>['v2']['catalog']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['v2']['catalog']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1>['v2']['catalog']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1ParentV2CatalogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1>['v2']['catalog']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1ParentV2CatalogQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta1(toValue(params))
          .v2.catalog.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1beta1ParentV2ServiceInstancesInstanceIdMutationKey() {
  return ['v1beta1', '/v1beta1/{parent}/v2/service_instances/{instance_id}', 'PUT'] as const
}

export function getPutV1beta1ParentV2ServiceInstancesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1>['v2']['service_instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1beta1>['v2']['service_instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1beta1>['v2']['service_instances']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1beta1>['v2']['service_instances']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1beta1>['v2']['service_instances']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1beta1ParentV2ServiceInstancesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta1(toValue(params))
        .v2.service_instances(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1beta1ParentV2ServiceInstancesInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1beta1>['v2']['service_instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1beta1>['v2']['service_instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1beta1>['v2']['service_instances']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1beta1>['v2']['service_instances']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1beta1>['v2']['service_instances']>['put']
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
  const mutationDefaults = getPutV1beta1ParentV2ServiceInstancesInstanceIdMutationOptions<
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
