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

export function getApisKey() {
  return ['apis'] as const
}

export function getApisAutoscalingV1IndexQueryKey() {
  return ['apis', '/apis/autoscaling/v1/'] as const
}

export function getApisAutoscalingV1IndexQueryOptions(
  options?: Parameters<typeof client.apis.autoscaling.v1.get>[0],
) {
  return {
    queryKey: getApisAutoscalingV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.autoscaling.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAutoscalingV1Index<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAutoscalingV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAutoscalingV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.autoscaling.v1.get({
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

export function getApisAutoscalingV1HorizontalpodautoscalersQueryKey() {
  return ['apis', '/apis/autoscaling/v1/horizontalpodautoscalers'] as const
}

export function getApisAutoscalingV1HorizontalpodautoscalersQueryOptions(
  options?: Parameters<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>[0],
) {
  return {
    queryKey: getApisAutoscalingV1HorizontalpodautoscalersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.autoscaling.v1.horizontalpodautoscalers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAutoscalingV1Horizontalpodautoscalers<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAutoscalingV1HorizontalpodautoscalersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAutoscalingV1HorizontalpodautoscalersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.autoscaling.v1.horizontalpodautoscalers.get({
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

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  options?: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.apis.autoscaling.v1.namespaces
                >['horizontalpodautoscalers']['get']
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
                  typeof client.apis.autoscaling.v1.namespaces
                >['horizontalpodautoscalers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.autoscaling.v1
          .namespaces(toValue(params))
          .horizontalpodautoscalers.get({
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

export function getPostApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    'POST',
  ] as const
}

export function getPostApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.apis.autoscaling.v1.namespaces
          >['horizontalpodautoscalers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.apis.autoscaling.v1.namespaces
                >['horizontalpodautoscalers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.apis.autoscaling.v1.namespaces
              >['horizontalpodautoscalers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.apis.autoscaling.v1.namespaces
              >['horizontalpodautoscalers']['post']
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
    getPostApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersMutationOptions<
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

export function getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    'DELETE',
  ] as const
}

export function getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v1.namespaces
        >['horizontalpodautoscalers']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.apis.autoscaling.v1.namespaces
          >['horizontalpodautoscalers']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.apis.autoscaling.v1.namespaces
        >['horizontalpodautoscalers']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.apis.autoscaling.v1.namespaces
        >['horizontalpodautoscalers']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v1.namespaces
        >['horizontalpodautoscalers']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.apis.autoscaling.v1.namespaces
                >['horizontalpodautoscalers']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.apis.autoscaling.v1.namespaces
              >['horizontalpodautoscalers']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.apis.autoscaling.v1.namespaces
              >['horizontalpodautoscalers']['delete']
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
    getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersMutationOptions<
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

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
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
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
        getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.autoscaling.v1
          .namespaces(toValue(params))
          .horizontalpodautoscalers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'PUT',
  ] as const
}

export function getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
  const mutationDefaults =
    getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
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

export function getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
    getDeleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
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

export function getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
    getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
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

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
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
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
        getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.autoscaling.v1
          .namespaces(toValue(params))
          .horizontalpodautoscalers(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
    getPutApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationOptions<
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

export function getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(toValue(params))
        .horizontalpodautoscalers(toValue(params2))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.apis.autoscaling.v1.namespaces
                  >['horizontalpodautoscalers']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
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
    getPatchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationOptions<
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

export function getApisAutoscalingV1WatchHorizontalpodautoscalersQueryKey() {
  return ['apis', '/apis/autoscaling/v1/watch/horizontalpodautoscalers'] as const
}

export function getApisAutoscalingV1WatchHorizontalpodautoscalersQueryOptions(
  options?: Parameters<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>[0],
) {
  return {
    queryKey: getApisAutoscalingV1WatchHorizontalpodautoscalersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAutoscalingV1WatchHorizontalpodautoscalers<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAutoscalingV1WatchHorizontalpodautoscalersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAutoscalingV1WatchHorizontalpodautoscalersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0]>,
) {
  return [
    'apis',
    '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers',
    toValue(params),
  ] as const
}

export function getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0]>,
  options?: Parameters<
    ReturnType<
      typeof client.apis.autoscaling.v1.watch.namespaces
    >['horizontalpodautoscalers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.autoscaling.v1.watch
        .namespaces(toValue(params))
        .horizontalpodautoscalers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v1.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v1.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.apis.autoscaling.v1.watch.namespaces
                >['horizontalpodautoscalers']['get']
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
                  typeof client.apis.autoscaling.v1.watch.namespaces
                >['horizontalpodautoscalers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.apis.autoscaling.v1.watch.namespaces
      >['horizontalpodautoscalers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.autoscaling.v1.watch
          .namespaces(toValue(params))
          .horizontalpodautoscalers.get({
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

export function getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis.autoscaling.v1.watch
        .namespaces(toValue(params))
        .horizontalpodautoscalers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.apis.autoscaling.v1.watch.namespaces
                  >['horizontalpodautoscalers']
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
                  ReturnType<
                    typeof client.apis.autoscaling.v1.watch.namespaces
                  >['horizontalpodautoscalers']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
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
        getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis.autoscaling.v1.watch
          .namespaces(toValue(params))
          .horizontalpodautoscalers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
