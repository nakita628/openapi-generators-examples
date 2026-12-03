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

export function getProviderKey() {
  return ['provider'] as const
}

export function getApiApplicationIndexQueryKey() {
  return ['api', '/api/application/'] as const
}

export function getApiApplicationIndexQueryOptions(
  options?: Parameters<typeof client.api.application.get>[0],
) {
  return {
    queryKey: getApiApplicationIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.application.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiApplicationIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.application.get>>, { error: null }>['data'],
          ReturnType<typeof getApiApplicationIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.application.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiApplicationIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.application.get({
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

export function getPostApiApplicationIndexMutationKey() {
  return ['api', '/api/application/', 'POST'] as const
}

export function getPostApiApplicationIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.application.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.application.post>[0]
      options?: Parameters<typeof client.api.application.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.application.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.application.post>[0]
            options?: Parameters<typeof client.api.application.post>[1]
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
  const mutationDefaults = getPostApiApplicationIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiApplicationDeployMutationKey() {
  return ['api', '/api/application/deploy', 'POST'] as const
}

export function getPostApiApplicationDeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.deploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.application.deploy.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.application.deploy.post>[0]
      options?: Parameters<typeof client.api.application.deploy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiApplicationDeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application.deploy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiApplicationDeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.deploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.application.deploy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.application.deploy.post>[0]
            options?: Parameters<typeof client.api.application.deploy.post>[1]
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
  const mutationDefaults = getPostApiApplicationDeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiApplicationDeployMutationKey() {
  return ['api', '/api/application/deploy', 'DELETE'] as const
}

export function getDeleteApiApplicationDeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.deploy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.application.deploy.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.application.deploy.delete>[0]
      options?: Parameters<typeof client.api.application.deploy.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiApplicationDeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application.deploy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiApplicationDeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.application.deploy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.application.deploy.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.application.deploy.delete>[0]
            options?: Parameters<typeof client.api.application.deploy.delete>[1]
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
  const mutationDefaults = getDeleteApiApplicationDeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiApplicationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.application>[0]>,
) {
  return ['api', '/api/application/{id}', toValue(params)] as const
}

export function getApiApplicationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.application>[0]>,
  options?: Parameters<ReturnType<typeof client.api.application>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiApplicationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .application(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.application>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.application>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiApplicationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.application>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiApplicationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .application(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiApplicationIdMutationKey() {
  return ['api', '/api/application/{id}', 'DELETE'] as const
}

export function getDeleteApiApplicationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.application>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiApplicationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.application(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.application>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.application>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.application>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.application>['delete']>[1]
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
  const mutationDefaults = getDeleteApiApplicationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFilterQueryKey() {
  return ['api', '/api/filter'] as const
}

export function getApiFilterQueryOptions(options?: Parameters<typeof client.api.filter.get>[0]) {
  return {
    queryKey: getApiFilterQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.filter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFilter<
  TData = Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.filter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.filter.get>>, { error: null }>['data'],
          ReturnType<typeof getApiFilterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.filter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFilterQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.filter.get({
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

export function getPostApiFilterMutationKey() {
  return ['api', '/api/filter', 'POST'] as const
}

export function getPostApiFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.filter.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.filter.post>[0]
      options?: Parameters<typeof client.api.filter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.filter.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.filter.post>[0]
            options?: Parameters<typeof client.api.filter.post>[1]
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
  const mutationDefaults = getPostApiFilterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFilterFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.filter.file>[0]>,
) {
  return ['api', '/api/filter/file/{id}', toValue(params)] as const
}

export function getApiFilterFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.filter.file>[0]>,
  options?: Parameters<ReturnType<typeof client.api.filter.file>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFilterFileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.filter
        .file(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFilterFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.filter.file>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.filter.file>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFilterFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.filter.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFilterFileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.filter
          .file(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFilterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.filter>[0]>,
) {
  return ['api', '/api/filter/{id}', toValue(params)] as const
}

export function getApiFilterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.filter>[0]>,
  options?: Parameters<ReturnType<typeof client.api.filter>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFilterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .filter(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFilterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.filter>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.filter>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFilterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.filter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFilterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .filter(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiFilterIdMutationKey() {
  return ['api', '/api/filter/{id}', 'DELETE'] as const
}

export function getDeleteApiFilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.filter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.filter>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.filter>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.filter>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.filter>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiFilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.filter(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiFilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.filter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.filter>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.filter>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.filter>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.filter>['delete']>[1]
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
  const mutationDefaults = getDeleteApiFilterIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOamTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oam>[0]>,
) {
  return ['api', '/api/oam/{type}', toValue(params)] as const
}

export function getApiOamTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oam>[0]>,
  options?: Parameters<ReturnType<typeof client.api.oam>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOamTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .oam(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOamType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oam>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oam>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOamTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.oam>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOamTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .oam(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiOamTypeMutationKey() {
  return ['api', '/api/oam/{type}', 'POST'] as const
}

export function getPostApiOamTypeMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.oam>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.oam>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.oam>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.oam>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.oam>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOamTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.oam(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOamType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.oam>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.oam>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.oam>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.oam>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.oam>['post']>[1]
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
  const mutationDefaults = getPostApiOamTypeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatternQueryKey() {
  return ['api', '/api/pattern'] as const
}

export function getApiPatternQueryOptions(options?: Parameters<typeof client.api.pattern.get>[0]) {
  return {
    queryKey: getApiPatternQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.pattern.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPattern<
  TData = Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.pattern.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPatternQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.pattern.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatternQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.pattern.get({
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

export function getPostApiPatternMutationKey() {
  return ['api', '/api/pattern', 'POST'] as const
}

export function getPostApiPatternMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pattern.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.pattern.post>[0]
      options?: Parameters<typeof client.api.pattern.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pattern.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPattern<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.pattern.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.pattern.post>[0]
            options?: Parameters<typeof client.api.pattern.post>[1]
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
  const mutationDefaults = getPostApiPatternMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiPatternDeployMutationKey() {
  return ['api', '/api/pattern/deploy', 'POST'] as const
}

export function getPostApiPatternDeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.deploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pattern.deploy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.pattern.deploy.post>[0]
      options?: Parameters<typeof client.api.pattern.deploy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatternDeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pattern.deploy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatternDeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.deploy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pattern.deploy.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.pattern.deploy.post>[0]
            options?: Parameters<typeof client.api.pattern.deploy.post>[1]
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
  const mutationDefaults = getPostApiPatternDeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPatternDeployMutationKey() {
  return ['api', '/api/pattern/deploy', 'DELETE'] as const
}

export function getDeleteApiPatternDeployMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.deploy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.pattern.deploy.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.pattern.deploy.delete>[0]
      options?: Parameters<typeof client.api.pattern.deploy.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatternDeployMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pattern.deploy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatternDeploy<
  TError = Exclude<Awaited<ReturnType<typeof client.api.pattern.deploy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.pattern.deploy.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.pattern.deploy.delete>[0]
            options?: Parameters<typeof client.api.pattern.deploy.delete>[1]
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
  const mutationDefaults = getDeleteApiPatternDeployMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatternIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pattern>[0]>,
) {
  return ['api', '/api/pattern/{id}', toValue(params)] as const
}

export function getApiPatternIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pattern>[0]>,
  options?: Parameters<ReturnType<typeof client.api.pattern>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatternIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .pattern(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatternId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pattern>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pattern>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatternIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.pattern>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatternIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .pattern(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPatternIdMutationKey() {
  return ['api', '/api/pattern/{id}', 'DELETE'] as const
}

export function getDeleteApiPatternIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.pattern>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.pattern>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.pattern>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.pattern>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatternIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.pattern(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatternId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.pattern>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.pattern>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.pattern>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.pattern>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.pattern>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPatternIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPerfProfileQueryKey() {
  return ['api', '/api/perf/profile'] as const
}

export function getApiPerfProfileQueryOptions(
  options?: Parameters<typeof client.api.perf.profile.get>[0],
) {
  return {
    queryKey: getApiPerfProfileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.perf.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPerfProfile<
  TData = Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.perf.profile.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPerfProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.perf.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPerfProfileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.perf.profile.get({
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

export function getApiPerfProfileResultQueryKey() {
  return ['api', '/api/perf/profile/result'] as const
}

export function getApiPerfProfileResultQueryOptions(
  options?: Parameters<typeof client.api.perf.profile.result.get>[0],
) {
  return {
    queryKey: getApiPerfProfileResultQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.perf.profile.result.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPerfProfileResult<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.perf.profile.result.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.perf.profile.result.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPerfProfileResultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.perf.profile.result.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPerfProfileResultQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.perf.profile.result.get({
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

export function getApiPerfProfileResultIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.perf.profile.result>[0]>,
) {
  return ['api', '/api/perf/profile/result/{id}', toValue(params)] as const
}

export function getApiPerfProfileResultIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.perf.profile.result>[0]>,
  options?: Parameters<ReturnType<typeof client.api.perf.profile.result>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPerfProfileResultIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.perf.profile
        .result(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPerfProfileResultId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.perf.profile.result>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.perf.profile.result>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPerfProfileResultIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.perf.profile.result>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPerfProfileResultIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.perf.profile
          .result(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProviderQueryKey(options?: Parameters<typeof client.api.provider.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/provider', keyArgs] as const
}

export function getApiProviderQueryOptions(
  options?: Parameters<typeof client.api.provider.get>[0],
) {
  return {
    queryKey: getApiProviderQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.provider.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProvider<
  TData = Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.provider.get>>, { error: null }>['data'],
          ReturnType<typeof getApiProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProviderQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.provider.get({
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

export function getApiProviderCapabilitiesQueryKey() {
  return ['api', '/api/provider/capabilities'] as const
}

export function getApiProviderCapabilitiesQueryOptions(
  options?: Parameters<typeof client.api.provider.capabilities.get>[0],
) {
  return {
    queryKey: getApiProviderCapabilitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.provider.capabilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProviderCapabilities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.capabilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.provider.capabilities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProviderCapabilitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.capabilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProviderCapabilitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.provider.capabilities.get({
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

export function getApiProviderExtensionQueryKey() {
  return ['api', '/api/provider/extension'] as const
}

export function getApiProviderExtensionQueryOptions(
  options?: Parameters<typeof client.api.provider.extension.get>[0],
) {
  return {
    queryKey: getApiProviderExtensionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.provider.extension.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProviderExtension<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.provider.extension.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.provider.extension.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.provider.extension.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.provider.extension.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProviderExtensionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.provider.extension.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProviderExtensionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.provider.extension.get({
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

export function getApiProvidersQueryKey() {
  return ['api', '/api/providers'] as const
}

export function getApiProvidersQueryOptions(
  options?: Parameters<typeof client.api.providers.get>[0],
) {
  return {
    queryKey: getApiProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProviders<
  TData = Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.providers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.providers.get({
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

export function getPostApiSystemAdapterManageMutationKey() {
  return ['api', '/api/system/adapter/manage', 'POST'] as const
}

export function getPostApiSystemAdapterManageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.manage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.adapter.manage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.system.adapter.manage.post>[0]
      options?: Parameters<typeof client.api.system.adapter.manage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemAdapterManageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.adapter.manage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemAdapterManage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.manage.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.adapter.manage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.system.adapter.manage.post>[0]
            options?: Parameters<typeof client.api.system.adapter.manage.post>[1]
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
  const mutationDefaults = getPostApiSystemAdapterManageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiSystemAdapterManageMutationKey() {
  return ['api', '/api/system/adapter/manage', 'DELETE'] as const
}

export function getDeleteApiSystemAdapterManageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.manage.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.adapter.manage.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.adapter.manage.delete>[0]
      options?: Parameters<typeof client.api.system.adapter.manage.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSystemAdapterManageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.adapter.manage.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSystemAdapterManage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.manage.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.adapter.manage.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.system.adapter.manage.delete>[0]
            options?: Parameters<typeof client.api.system.adapter.manage.delete>[1]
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
  const mutationDefaults = getDeleteApiSystemAdapterManageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSystemAdapterOperationMutationKey() {
  return ['api', '/api/system/adapter/operation', 'POST'] as const
}

export function getPostApiSystemAdapterOperationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.operation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.adapter.operation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.adapter.operation.post>[0]
      options?: Parameters<typeof client.api.system.adapter.operation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemAdapterOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.adapter.operation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemAdapterOperation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.adapter.operation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.adapter.operation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.system.adapter.operation.post>[0]
            options?: Parameters<typeof client.api.system.adapter.operation.post>[1]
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
  const mutationDefaults = getPostApiSystemAdapterOperationMutationOptions<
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

export function getApiSystemAdaptersQueryKey(
  options?: Parameters<typeof client.api.system.adapters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/system/adapters', keyArgs] as const
}

export function getApiSystemAdaptersQueryOptions(
  options?: Parameters<typeof client.api.system.adapters.get>[0],
) {
  return {
    queryKey: getApiSystemAdaptersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.system.adapters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSystemAdapters<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.adapters.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.adapters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.adapters.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.system.adapters.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSystemAdaptersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.adapters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSystemAdaptersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.system.adapters.get({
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

export function getPostApiSystemKubernetesMutationKey() {
  return ['api', '/api/system/kubernetes', 'POST'] as const
}

export function getPostApiSystemKubernetesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.kubernetes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.system.kubernetes.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.kubernetes.post>[0]
      options?: Parameters<typeof client.api.system.kubernetes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemKubernetesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.kubernetes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemKubernetes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.kubernetes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.kubernetes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.system.kubernetes.post>[0]
            options?: Parameters<typeof client.api.system.kubernetes.post>[1]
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
  const mutationDefaults = getPostApiSystemKubernetesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiSystemKubernetesMutationKey() {
  return ['api', '/api/system/kubernetes', 'DELETE'] as const
}

export function getDeleteApiSystemKubernetesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.kubernetes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.kubernetes.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.kubernetes.delete>[0]
      options?: Parameters<typeof client.api.system.kubernetes.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSystemKubernetesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.kubernetes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSystemKubernetes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.kubernetes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.kubernetes.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.system.kubernetes.delete>[0]
            options?: Parameters<typeof client.api.system.kubernetes.delete>[1]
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
  const mutationDefaults = getDeleteApiSystemKubernetesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSystemKubernetesContextsMutationKey() {
  return ['api', '/api/system/kubernetes/contexts', 'POST'] as const
}

export function getPostApiSystemKubernetesContextsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.kubernetes.contexts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.system.kubernetes.contexts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.system.kubernetes.contexts.post>[0]
      options?: Parameters<typeof client.api.system.kubernetes.contexts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSystemKubernetesContextsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.system.kubernetes.contexts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSystemKubernetesContexts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.kubernetes.contexts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.kubernetes.contexts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.system.kubernetes.contexts.post>[0]
            options?: Parameters<typeof client.api.system.kubernetes.contexts.post>[1]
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
  const mutationDefaults = getPostApiSystemKubernetesContextsMutationOptions<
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

export function getApiSystemKubernetesPingQueryKey() {
  return ['api', '/api/system/kubernetes/ping'] as const
}

export function getApiSystemKubernetesPingQueryOptions(
  options?: Parameters<typeof client.api.system.kubernetes.ping.get>[0],
) {
  return {
    queryKey: getApiSystemKubernetesPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.system.kubernetes.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSystemKubernetesPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.system.kubernetes.ping.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSystemKubernetesPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.kubernetes.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSystemKubernetesPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.system.kubernetes.ping.get({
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

export function getApiSystemMeshsyncGrafanaQueryKey() {
  return ['api', '/api/system/meshsync/grafana'] as const
}

export function getApiSystemMeshsyncGrafanaQueryOptions(
  options?: Parameters<typeof client.api.system.meshsync.grafana.get>[0],
) {
  return {
    queryKey: getApiSystemMeshsyncGrafanaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.system.meshsync.grafana.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSystemMeshsyncGrafana<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.system.meshsync.grafana.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSystemMeshsyncGrafanaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.meshsync.grafana.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSystemMeshsyncGrafanaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.system.meshsync.grafana.get({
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

export function getApiSystemMeshsyncPrometheusQueryKey() {
  return ['api', '/api/system/meshsync/prometheus'] as const
}

export function getApiSystemMeshsyncPrometheusQueryOptions(
  options?: Parameters<typeof client.api.system.meshsync.prometheus.get>[0],
) {
  return {
    queryKey: getApiSystemMeshsyncPrometheusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.system.meshsync.prometheus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSystemMeshsyncPrometheus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.system.meshsync.prometheus.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSystemMeshsyncPrometheusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.meshsync.prometheus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSystemMeshsyncPrometheusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.system.meshsync.prometheus.get({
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

export function getApiSystemSyncQueryKey() {
  return ['api', '/api/system/sync'] as const
}

export function getApiSystemSyncQueryOptions(
  options?: Parameters<typeof client.api.system.sync.get>[0],
) {
  return {
    queryKey: getApiSystemSyncQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.system.sync.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSystemSync<
  TData = Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.sync.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.system.sync.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSystemSyncQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.sync.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSystemSyncQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.system.sync.get({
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

export function getApiSystemVersionQueryKey() {
  return ['api', '/api/system/version'] as const
}

export function getApiSystemVersionQueryOptions(
  options?: Parameters<typeof client.api.system.version.get>[0],
) {
  return {
    queryKey: getApiSystemVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.system.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSystemVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.system.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.system.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.system.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSystemVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSystemVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.system.version.get({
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

export function getPostApiTelemetryMetricsBoardImportMutationKey() {
  return ['api', '/api/telemetry/metrics/board_import', 'POST'] as const
}

export function getPostApiTelemetryMetricsBoardImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.board_import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.board_import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.telemetry.metrics.board_import.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.board_import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsBoardImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.board_import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsBoardImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.board_import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.board_import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.telemetry.metrics.board_import.post>[0]
            options?: Parameters<typeof client.api.telemetry.metrics.board_import.post>[1]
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
  const mutationDefaults = getPostApiTelemetryMetricsBoardImportMutationOptions<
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

export function getPostApiTelemetryMetricsBoardsMutationKey() {
  return ['api', '/api/telemetry/metrics/boards', 'POST'] as const
}

export function getPostApiTelemetryMetricsBoardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.boards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.boards.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.telemetry.metrics.boards.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.boards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsBoardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.boards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsBoards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.boards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.boards.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.telemetry.metrics.boards.post>[0]
            options?: Parameters<typeof client.api.telemetry.metrics.boards.post>[1]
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
  const mutationDefaults = getPostApiTelemetryMetricsBoardsMutationOptions<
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

export function getApiTelemetryMetricsConfigQueryKey() {
  return ['api', '/api/telemetry/metrics/config'] as const
}

export function getApiTelemetryMetricsConfigQueryOptions(
  options?: Parameters<typeof client.api.telemetry.metrics.config.get>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics.config.get({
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

export function getPostApiTelemetryMetricsConfigMutationKey() {
  return ['api', '/api/telemetry/metrics/config', 'POST'] as const
}

export function getPostApiTelemetryMetricsConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.config.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.telemetry.metrics.config.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.config.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.telemetry.metrics.config.post>[0]
            options?: Parameters<typeof client.api.telemetry.metrics.config.post>[1]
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
  const mutationDefaults = getPostApiTelemetryMetricsConfigMutationOptions<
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

export function getDeleteApiTelemetryMetricsConfigMutationKey() {
  return ['api', '/api/telemetry/metrics/config', 'DELETE'] as const
}

export function getDeleteApiTelemetryMetricsConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.config.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.telemetry.metrics.config.delete>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.config.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTelemetryMetricsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.config.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTelemetryMetricsConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.config.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.config.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.telemetry.metrics.config.delete>[0]
            options?: Parameters<typeof client.api.telemetry.metrics.config.delete>[1]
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
  const mutationDefaults = getDeleteApiTelemetryMetricsConfigMutationOptions<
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

export function getApiTelemetryMetricsGrafanaBoardsQueryKey(
  options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/telemetry/metrics/grafana/boards', keyArgs] as const
}

export function getApiTelemetryMetricsGrafanaBoardsQueryOptions(
  options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.get>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsGrafanaBoardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.boards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsGrafanaBoards<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsGrafanaBoardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsGrafanaBoardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics.grafana.boards.get({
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

export function getPostApiTelemetryMetricsGrafanaBoardsMutationKey() {
  return ['api', '/api/telemetry/metrics/grafana/boards', 'POST'] as const
}

export function getPostApiTelemetryMetricsGrafanaBoardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsGrafanaBoardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.boards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsGrafanaBoards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.boards.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.post>[0]
            options?: Parameters<typeof client.api.telemetry.metrics.grafana.boards.post>[1]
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
  const mutationDefaults = getPostApiTelemetryMetricsGrafanaBoardsMutationOptions<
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

export function getApiTelemetryMetricsGrafanaConfigQueryKey() {
  return ['api', '/api/telemetry/metrics/grafana/config'] as const
}

export function getApiTelemetryMetricsGrafanaConfigQueryOptions(
  options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.get>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsGrafanaConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsGrafanaConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsGrafanaConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsGrafanaConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics.grafana.config.get({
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

export function getPostApiTelemetryMetricsGrafanaConfigMutationKey() {
  return ['api', '/api/telemetry/metrics/grafana/config', 'POST'] as const
}

export function getPostApiTelemetryMetricsGrafanaConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.telemetry.metrics.grafana.config.post>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTelemetryMetricsGrafanaConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTelemetryMetricsGrafanaConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.telemetry.metrics.grafana.config.post>[0]
            options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.post>[1]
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
  const mutationDefaults = getPostApiTelemetryMetricsGrafanaConfigMutationOptions<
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

export function getDeleteApiTelemetryMetricsGrafanaConfigMutationKey() {
  return ['api', '/api/telemetry/metrics/grafana/config', 'DELETE'] as const
}

export function getDeleteApiTelemetryMetricsGrafanaConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.telemetry.metrics.grafana.config.delete>[0]
      options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTelemetryMetricsGrafanaConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.config.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTelemetryMetricsGrafanaConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.config.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.telemetry.metrics.grafana.config.delete>[0]
            options?: Parameters<typeof client.api.telemetry.metrics.grafana.config.delete>[1]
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
  const mutationDefaults = getDeleteApiTelemetryMetricsGrafanaConfigMutationOptions<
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

export function getApiTelemetryMetricsGrafanaPingQueryKey() {
  return ['api', '/api/telemetry/metrics/grafana/ping'] as const
}

export function getApiTelemetryMetricsGrafanaPingQueryOptions(
  options?: Parameters<typeof client.api.telemetry.metrics.grafana.ping.get>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsGrafanaPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsGrafanaPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.ping.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsGrafanaPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsGrafanaPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics.grafana.ping.get({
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

export function getApiTelemetryMetricsGrafanaQueryQueryKey() {
  return ['api', '/api/telemetry/metrics/grafana/query'] as const
}

export function getApiTelemetryMetricsGrafanaQueryQueryOptions(
  options?: Parameters<typeof client.api.telemetry.metrics.grafana.query.get>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsGrafanaQueryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsGrafanaQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.query.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsGrafanaQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsGrafanaQueryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics.grafana.query.get({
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

export function getApiTelemetryMetricsGrafanaScanQueryKey() {
  return ['api', '/api/telemetry/metrics/grafana/scan'] as const
}

export function getApiTelemetryMetricsGrafanaScanQueryOptions(
  options?: Parameters<typeof client.api.telemetry.metrics.grafana.scan.get>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsGrafanaScanQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics.grafana.scan.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsGrafanaScan<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.grafana.scan.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsGrafanaScanQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.grafana.scan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsGrafanaScanQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics.grafana.scan.get({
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

export function getApiTelemetryMetricsPingQueryKey() {
  return ['api', '/api/telemetry/metrics/ping'] as const
}

export function getApiTelemetryMetricsPingQueryOptions(
  options?: Parameters<typeof client.api.telemetry.metrics.ping.get>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsPing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.ping.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics.ping.get({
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

export function getApiTelemetryMetricsQueryQueryKey() {
  return ['api', '/api/telemetry/metrics/query'] as const
}

export function getApiTelemetryMetricsQueryQueryOptions(
  options?: Parameters<typeof client.api.telemetry.metrics.query.get>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsQueryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsQuery<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.telemetry.metrics.query.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.telemetry.metrics.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsQueryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics.query.get({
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

export function getApiTelemetryMetricsStaticBoardQueryKey() {
  return ['api', '/api/telemetry/metrics/static-board'] as const
}

export function getApiTelemetryMetricsStaticBoardQueryOptions(
  options?: Parameters<(typeof client.api.telemetry.metrics)['static-board']['get']>[0],
) {
  return {
    queryKey: getApiTelemetryMetricsStaticBoardQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.telemetry.metrics['static-board'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTelemetryMetricsStaticBoard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.telemetry.metrics)['static-board']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTelemetryMetricsStaticBoardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.telemetry.metrics)['static-board']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTelemetryMetricsStaticBoardQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.telemetry.metrics['static-board'].get({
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

export function getApiUserLoginQueryKey() {
  return ['api', '/api/user/login'] as const
}

export function getApiUserLoginQueryOptions(
  options?: Parameters<typeof client.api.user.login.get>[0],
) {
  return {
    queryKey: getApiUserLoginQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserLogin<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.user.login.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUserLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserLoginQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.login.get({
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

export function getApiUserLogoutQueryKey() {
  return ['api', '/api/user/logout'] as const
}

export function getApiUserLogoutQueryOptions(
  options?: Parameters<typeof client.api.user.logout.get>[0],
) {
  return {
    queryKey: getApiUserLogoutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserLogout<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.user.logout.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUserLogoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserLogoutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.logout.get({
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

export function getApiUserPerformanceProfilesQueryKey() {
  return ['api', '/api/user/performance/profiles'] as const
}

export function getApiUserPerformanceProfilesQueryOptions(
  options?: Parameters<typeof client.api.user.performance.profiles.get>[0],
) {
  return {
    queryKey: getApiUserPerformanceProfilesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.performance.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserPerformanceProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.user.performance.profiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserPerformanceProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.performance.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserPerformanceProfilesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.performance.profiles.get({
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

export function getPostApiUserPerformanceProfilesMutationKey() {
  return ['api', '/api/user/performance/profiles', 'POST'] as const
}

export function getPostApiUserPerformanceProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.user.performance.profiles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.performance.profiles.post>[0]
      options?: Parameters<typeof client.api.user.performance.profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserPerformanceProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.performance.profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserPerformanceProfiles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.user.performance.profiles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.user.performance.profiles.post>[0]
            options?: Parameters<typeof client.api.user.performance.profiles.post>[1]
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
  const mutationDefaults = getPostApiUserPerformanceProfilesMutationOptions<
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

export function getApiUserPerformanceProfilesResultsQueryKey() {
  return ['api', '/api/user/performance/profiles/results'] as const
}

export function getApiUserPerformanceProfilesResultsQueryOptions(
  options?: Parameters<typeof client.api.user.performance.profiles.results.get>[0],
) {
  return {
    queryKey: getApiUserPerformanceProfilesResultsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.performance.profiles.results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserPerformanceProfilesResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.user.performance.profiles.results.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserPerformanceProfilesResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.performance.profiles.results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserPerformanceProfilesResultsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.performance.profiles.results.get({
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

export function getApiUserPerformanceProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
) {
  return ['api', '/api/user/performance/profiles/{id}', toValue(params)] as const
}

export function getApiUserPerformanceProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserPerformanceProfilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.performance
        .profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserPerformanceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserPerformanceProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserPerformanceProfilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.performance
          .profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiUserPerformanceProfilesIdMutationKey() {
  return ['api', '/api/user/performance/profiles/{id}', 'DELETE'] as const
}

export function getDeleteApiUserPerformanceProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserPerformanceProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.performance
        .profiles(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserPerformanceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.user.performance.profiles>['delete']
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
  const mutationDefaults = getDeleteApiUserPerformanceProfilesIdMutationOptions<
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

export function getApiUserPerformanceProfilesIdResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
) {
  return ['api', '/api/user/performance/profiles/{id}/results', toValue(params)] as const
}

export function getApiUserPerformanceProfilesIdResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.user.performance.profiles>['results']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiUserPerformanceProfilesIdResultsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.performance
        .profiles(toValue(params))
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserPerformanceProfilesIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.user.performance.profiles>['results']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserPerformanceProfilesIdResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.user.performance.profiles>['results']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserPerformanceProfilesIdResultsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.performance
          .profiles(toValue(params))
          .results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserPerformanceProfilesIdRunQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
) {
  return ['api', '/api/user/performance/profiles/{id}/run', toValue(params)] as const
}

export function getApiUserPerformanceProfilesIdRunQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserPerformanceProfilesIdRunQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.performance
        .profiles(toValue(params))
        .run.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserPerformanceProfilesIdRun<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.performance.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserPerformanceProfilesIdRunQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.performance.profiles>['run']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserPerformanceProfilesIdRunQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.performance
          .profiles(toValue(params))
          .run.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserPrefsQueryKey() {
  return ['api', '/api/user/prefs'] as const
}

export function getApiUserPrefsQueryOptions(
  options?: Parameters<typeof client.api.user.prefs.get>[0],
) {
  return {
    queryKey: getApiUserPrefsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.prefs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserPrefs<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.user.prefs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUserPrefsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.prefs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserPrefsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.prefs.get({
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

export function getPostApiUserPrefsMutationKey() {
  return ['api', '/api/user/prefs', 'POST'] as const
}

export function getPostApiUserPrefsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.prefs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.prefs.post>[0]
      options?: Parameters<typeof client.api.user.prefs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserPrefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.prefs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserPrefs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.user.prefs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.user.prefs.post>[0]
            options?: Parameters<typeof client.api.user.prefs.post>[1]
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
  const mutationDefaults = getPostApiUserPrefsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserPrefsPerfQueryKey(
  options?: Parameters<typeof client.api.user.prefs.perf.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user/prefs/perf', keyArgs] as const
}

export function getApiUserPrefsPerfQueryOptions(
  options?: Parameters<typeof client.api.user.prefs.perf.get>[0],
) {
  return {
    queryKey: getApiUserPrefsPerfQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.prefs.perf.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserPrefsPerf<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.user.prefs.perf.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserPrefsPerfQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.prefs.perf.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserPrefsPerfQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.prefs.perf.get({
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

export function getPostApiUserPrefsPerfMutationKey() {
  return ['api', '/api/user/prefs/perf', 'POST'] as const
}

export function getPostApiUserPrefsPerfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.prefs.perf.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.user.prefs.perf.post>[0]
      options?: Parameters<typeof client.api.user.prefs.perf.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserPrefsPerfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.prefs.perf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserPrefsPerf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.user.prefs.perf.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.user.prefs.perf.post>[0]
            options?: Parameters<typeof client.api.user.prefs.perf.post>[1]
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
  const mutationDefaults = getPostApiUserPrefsPerfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiUserPrefsPerfMutationKey() {
  return ['api', '/api/user/prefs/perf', 'DELETE'] as const
}

export function getDeleteApiUserPrefsPerfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.prefs.perf.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.prefs.perf.delete>[0]
      options?: Parameters<typeof client.api.user.prefs.perf.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserPrefsPerfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.prefs.perf.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserPrefsPerf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.prefs.perf.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.user.prefs.perf.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.user.prefs.perf.delete>[0]
            options?: Parameters<typeof client.api.user.prefs.perf.delete>[1]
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
  const mutationDefaults = getDeleteApiUserPrefsPerfMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserSchedulesQueryKey() {
  return ['api', '/api/user/schedules'] as const
}

export function getApiUserSchedulesQueryOptions(
  options?: Parameters<typeof client.api.user.schedules.get>[0],
) {
  return {
    queryKey: getApiUserSchedulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.user.schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.user.schedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.user.schedules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserSchedulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.schedules.get({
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

export function getPostApiUserSchedulesMutationKey() {
  return ['api', '/api/user/schedules', 'POST'] as const
}

export function getPostApiUserSchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.schedules.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.schedules.post>[0]
      options?: Parameters<typeof client.api.user.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.user.schedules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.user.schedules.post>[0]
            options?: Parameters<typeof client.api.user.schedules.post>[1]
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
  const mutationDefaults = getPostApiUserSchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserSchedulesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.schedules>[0]>,
) {
  return ['api', '/api/user/schedules/{id}', toValue(params)] as const
}

export function getApiUserSchedulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.schedules>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user.schedules>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserSchedulesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user
        .schedules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.schedules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserSchedulesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserSchedulesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user
          .schedules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiUserSchedulesIdMutationKey() {
  return ['api', '/api/user/schedules/{id}', 'DELETE'] as const
}

export function getDeleteApiUserSchedulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.user.schedules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.user.schedules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.user.schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserSchedulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.schedules(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserSchedulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user.schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user.schedules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.user.schedules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.user.schedules>['delete']>[1]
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
  const mutationDefaults = getDeleteApiUserSchedulesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiUserTokenQueryKey() {
  return ['api', '/api/user/token'] as const
}

export function getApiUserTokenQueryOptions(
  options?: Parameters<typeof client.api.user.token.get>[0],
) {
  return {
    queryKey: getApiUserTokenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserToken<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.user.token.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUserTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserTokenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.token.get({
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

export function getPostApiUserTokenMutationKey() {
  return ['api', '/api/user/token', 'POST'] as const
}

export function getPostApiUserTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.user.token.post>[0]
      options?: Parameters<typeof client.api.user.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.user.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.user.token.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.user.token.post>[0]
            options?: Parameters<typeof client.api.user.token.post>[1]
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
  const mutationDefaults = getPostApiUserTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProviderQueryKey() {
  return ['provider', '/provider'] as const
}

export function getProviderQueryOptions(options?: Parameters<typeof client.provider.get>[0]) {
  return {
    queryKey: getProviderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.provider.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProvider<
  TData = Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.provider.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.provider.get>>, { error: null }>['data'],
          ReturnType<typeof getProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.provider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProviderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.provider.get({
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
