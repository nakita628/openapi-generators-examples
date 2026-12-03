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

export function getV1OperationsQueryKey(options?: Parameters<typeof client.v1.operations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/operations', keyArgs] as const
}

export function getV1OperationsQueryOptions(
  options?: Parameters<typeof client.v1.operations.get>[0],
) {
  return {
    queryKey: getV1OperationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.operations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Operations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.operations.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.operations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OperationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.operations.get({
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

export function getV1ServicesQueryKey(options?: Parameters<typeof client.v1.services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services', keyArgs] as const
}

export function getV1ServicesQueryOptions(options?: Parameters<typeof client.v1.services.get>[0]) {
  return {
    queryKey: getV1ServicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Services<
  TData = Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.services.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ServicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.services.get({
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

export function getPostV1ServicesMutationKey() {
  return ['v1', '/v1/services', 'POST'] as const
}

export function getPostV1ServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.services.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.services.post>[0]
      options?: Parameters<typeof client.v1.services.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.services.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.services.post>[0]
            options?: Parameters<typeof client.v1.services.post>[1]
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
  const mutationDefaults = getPostV1ServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ServicesServiceNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
) {
  return ['v1', '/v1/services/{serviceName}', toValue(params)] as const
}

export function getV1ServicesServiceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ServicesServiceNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ServicesServiceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ServicesServiceNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ServicesServiceNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ServicesServiceNameMutationKey() {
  return ['v1', '/v1/services/{serviceName}', 'DELETE'] as const
}

export function getDeleteV1ServicesServiceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ServicesServiceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ServicesServiceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.services>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ServicesServiceNameMutationOptions<TError, TOnMutateResult>(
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

export function getV1ServicesServiceNameConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.services>['config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services/{serviceName}/config', toValue(params), keyArgs] as const
}

export function getV1ServicesServiceNameConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.services>['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ServicesServiceNameConfigQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .services(toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ServicesServiceNameConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ServicesServiceNameConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ServicesServiceNameConfigQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .services(toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ServicesServiceNameConfigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.services>['configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services/{serviceName}/configs', toValue(params), keyArgs] as const
}

export function getV1ServicesServiceNameConfigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.services>['configs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ServicesServiceNameConfigsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .services(toValue(params))
        .configs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ServicesServiceNameConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ServicesServiceNameConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ServicesServiceNameConfigsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .services(toValue(params))
          .configs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ServicesServiceNameConfigsMutationKey() {
  return ['v1', '/v1/services/{serviceName}/configs', 'POST'] as const
}

export function getPostV1ServicesServiceNameConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.services>['configs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.services>['configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesServiceNameConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services(toValue(params)).configs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicesServiceNameConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.services>['configs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.services>['configs']['post']>[1]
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
  const mutationDefaults = getPostV1ServicesServiceNameConfigsMutationOptions<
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

export function getV1ServicesServiceNameConfigsConfigIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.services>['configs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/services/{serviceName}/configs/{configId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ServicesServiceNameConfigsConfigIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.services>['configs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1ServicesServiceNameConfigsConfigIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .services(toValue(params))
        .configs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ServicesServiceNameConfigsConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.services>['configs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ServicesServiceNameConfigsConfigIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ServicesServiceNameConfigsConfigIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .services(toValue(params))
          .configs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ServicesServiceNameConfigsSubmitMutationKey() {
  return ['v1', '/v1/services/{serviceName}/configs:submit', 'POST'] as const
}

export function getPostV1ServicesServiceNameConfigsSubmitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs:submit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs:submit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.services>['configs:submit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.services>['configs:submit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesServiceNameConfigsSubmitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .services(toValue(params))
        ['configs:submit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicesServiceNameConfigsSubmit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs:submit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['configs:submit']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.services>['configs:submit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.services>['configs:submit']['post']>[1]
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
  const mutationDefaults = getPostV1ServicesServiceNameConfigsSubmitMutationOptions<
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

export function getV1ServicesServiceNameRolloutsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/services/{serviceName}/rollouts', toValue(params), keyArgs] as const
}

export function getV1ServicesServiceNameRolloutsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ServicesServiceNameRolloutsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .services(toValue(params))
        .rollouts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ServicesServiceNameRollouts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ServicesServiceNameRolloutsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ServicesServiceNameRolloutsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .services(toValue(params))
          .rollouts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ServicesServiceNameRolloutsMutationKey() {
  return ['v1', '/v1/services/{serviceName}/rollouts', 'POST'] as const
}

export function getPostV1ServicesServiceNameRolloutsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.services>['rollouts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesServiceNameRolloutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.services(toValue(params)).rollouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicesServiceNameRollouts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.services>['rollouts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.services>['rollouts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.services>['rollouts']['post']>[1]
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
  const mutationDefaults = getPostV1ServicesServiceNameRolloutsMutationOptions<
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

export function getV1ServicesServiceNameRolloutsRolloutIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.services>['rollouts']>[0]>,
) {
  return [
    'v1',
    '/v1/services/{serviceName}/rollouts/{rolloutId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ServicesServiceNameRolloutsRolloutIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.services>['rollouts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ServicesServiceNameRolloutsRolloutIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .services(toValue(params))
        .rollouts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ServicesServiceNameRolloutsRolloutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.services>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.services>['rollouts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ServicesServiceNameRolloutsRolloutIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.services>['rollouts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ServicesServiceNameRolloutsRolloutIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .services(toValue(params))
          .rollouts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ServicesGenerateConfigReportMutationKey() {
  return ['v1', '/v1/services:generateConfigReport', 'POST'] as const
}

export function getPostV1ServicesGenerateConfigReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['services:generateConfigReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['services:generateConfigReport']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['services:generateConfigReport']['post']>[0]
      options?: Parameters<(typeof client.v1)['services:generateConfigReport']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ServicesGenerateConfigReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['services:generateConfigReport'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ServicesGenerateConfigReport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['services:generateConfigReport']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['services:generateConfigReport']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['services:generateConfigReport']['post']>[0]
            options?: Parameters<(typeof client.v1)['services:generateConfigReport']['post']>[1]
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
  const mutationDefaults = getPostV1ServicesGenerateConfigReportMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1NameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return ['v1', '/v1/{name}', toValue(params)] as const
}

export function getV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
