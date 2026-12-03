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

export function getV1beta2Key() {
  return ['v1beta2'] as const
}

export function getV1beta2NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
) {
  return ['v1beta2', '/v1beta2/{name}', toValue(params)] as const
}

export function getV1beta2NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta2>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta2NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta2NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta2NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1beta2NameMutationKey() {
  return ['v1beta2', '/v1beta2/{name}', 'DELETE'] as const
}

export function getDeleteV1beta2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['delete']>[1]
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
  const mutationDefaults = getDeleteV1beta2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1beta2NameMutationKey() {
  return ['v1beta2', '/v1beta2/{name}', 'PATCH'] as const
}

export function getPatchV1beta2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1beta2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta2>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['patch']>[1]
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
  const mutationDefaults = getPatchV1beta2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1beta2ParentModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta2>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta2', '/v1beta2/{parent}/models', toValue(params), keyArgs] as const
}

export function getV1beta2ParentModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta2>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta2ParentModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1beta2(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta2ParentModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta2ParentModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta2>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta2ParentModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1beta2(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1beta2ParentModelsMutationKey() {
  return ['v1beta2', '/v1beta2/{parent}/models', 'POST'] as const
}

export function getPostV1beta2ParentModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta2>['models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta2>['models']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta2>['models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta2ParentModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta2(toValue(params)).models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta2ParentModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta2>['models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta2>['models']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta2>['models']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta2>['models']['post']>[1]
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
  const mutationDefaults = getPostV1beta2ParentModelsMutationOptions<TError, TOnMutateResult>(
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
