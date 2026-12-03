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

export function getV1alphaKey() {
  return ['v1alpha'] as const
}

export function getV1alphaNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
) {
  return ['v1alpha', '/v1alpha/{name}', toValue(params)] as const
}

export function getV1alphaNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alphaNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alphaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alphaNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alphaNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1alphaNameMutationKey() {
  return ['v1alpha', '/v1alpha/{name}', 'DELETE'] as const
}

export function getDeleteV1alphaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alphaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1alpha>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['delete']>[1]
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
  const mutationDefaults = getDeleteV1alphaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1alphaNameMutationKey() {
  return ['v1alpha', '/v1alpha/{name}', 'PATCH'] as const
}

export function getPatchV1alphaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alphaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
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
  const mutationDefaults = getPatchV1alphaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alphaParentInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
) {
  return ['v1alpha', '/v1alpha/{parent}/instances', toValue(params)] as const
}

export function getV1alphaParentInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alphaParentInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alphaParentInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alphaParentInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alphaParentInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1alphaParentInstancesMutationKey() {
  return ['v1alpha', '/v1alpha/{parent}/instances', 'POST'] as const
}

export function getPostV1alphaParentInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alphaParentInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(toValue(params)).instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alphaParentInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha>['instances']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['instances']['post']>[1]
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
  const mutationDefaults = getPostV1alphaParentInstancesMutationOptions<TError, TOnMutateResult>(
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

export function getV1alphaParentWorkerpoolsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/{parent}/workerpools', toValue(params), keyArgs] as const
}

export function getV1alphaParentWorkerpoolsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1alphaParentWorkerpoolsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1alpha(toValue(params))
        .workerpools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1alphaParentWorkerpools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1alphaParentWorkerpoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1alphaParentWorkerpoolsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1alpha(toValue(params))
          .workerpools.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1alphaParentWorkerpoolsMutationKey() {
  return ['v1alpha', '/v1alpha/{parent}/workerpools', 'POST'] as const
}

export function getPostV1alphaParentWorkerpoolsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alphaParentWorkerpoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(toValue(params)).workerpools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alphaParentWorkerpools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1alpha>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['post']>[1]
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
  const mutationDefaults = getPostV1alphaParentWorkerpoolsMutationOptions<TError, TOnMutateResult>(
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
