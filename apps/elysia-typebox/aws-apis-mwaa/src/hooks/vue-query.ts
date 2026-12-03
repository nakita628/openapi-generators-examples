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

export function getClitokenKey() {
  return ['clitoken'] as const
}

export function getEnvironmentsKey() {
  return ['environments'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getWebtokenKey() {
  return ['webtoken'] as const
}

export function getPostClitokenNameMutationKey() {
  return ['clitoken', '/clitoken/{Name}', 'POST'] as const
}

export function getPostClitokenNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clitoken>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.clitoken>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clitoken>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clitoken>['post']>[0]
      options?: Parameters<ReturnType<typeof client.clitoken>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClitokenNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clitoken(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClitokenName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clitoken>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clitoken>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clitoken>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.clitoken>['post']>[0]
            options?: Parameters<ReturnType<typeof client.clitoken>['post']>[1]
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
  const mutationDefaults = getPostClitokenNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
) {
  return ['environments', '/environments/{Name}', toValue(params)] as const
}

export function getEnvironmentsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  return {
    queryKey: computed(() => getEnvironmentsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .environments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironmentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEnvironmentsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEnvironmentsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .environments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutEnvironmentsNameMutationKey() {
  return ['environments', '/environments/{Name}', 'PUT'] as const
}

export function getPutEnvironmentsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnvironmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEnvironmentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.environments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.environments>['put']>[1]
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
  const mutationDefaults = getPutEnvironmentsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteEnvironmentsNameMutationKey() {
  return ['environments', '/environments/{Name}', 'DELETE'] as const
}

export function getDeleteEnvironmentsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEnvironmentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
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
  const mutationDefaults = getDeleteEnvironmentsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEnvironmentsNameMutationKey() {
  return ['environments', '/environments/{Name}', 'PATCH'] as const
}

export function getPatchEnvironmentsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnvironmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEnvironmentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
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
  const mutationDefaults = getPatchEnvironmentsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebtokenNameMutationKey() {
  return ['webtoken', '/webtoken/{Name}', 'POST'] as const
}

export function getPostWebtokenNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webtoken>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webtoken>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webtoken>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webtoken>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webtoken>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebtokenNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webtoken(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebtokenName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webtoken>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webtoken>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webtoken>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webtoken>['post']>[0]
            options?: Parameters<ReturnType<typeof client.webtoken>['post']>[1]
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
  const mutationDefaults = getPostWebtokenNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentsQueryKey(options?: Parameters<typeof client.environments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments', keyArgs] as const
}

export function getEnvironmentsQueryOptions(
  options?: Parameters<typeof client.environments.get>[0],
) {
  return {
    queryKey: getEnvironmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
          ReturnType<typeof getEnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEnvironmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.environments.get({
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{ResourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMetricsEnvironmentsEnvironmentNameMutationKey() {
  return ['metrics', '/metrics/environments/{EnvironmentName}', 'POST'] as const
}

export function getPostMetricsEnvironmentsEnvironmentNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.environments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.metrics.environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.environments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metrics.environments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.metrics.environments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsEnvironmentsEnvironmentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.environments(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetricsEnvironmentsEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.environments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metrics.environments>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.metrics.environments>['post']>[0]
            options?: Parameters<ReturnType<typeof client.metrics.environments>['post']>[1]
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
  const mutationDefaults = getPostMetricsEnvironmentsEnvironmentNameMutationOptions<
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
