import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisAutoscalingV1IndexQueryKey() {
  return ['apis', '/apis/autoscaling/v1/'] as const
}

export function getApisAutoscalingV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.autoscaling.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV1IndexQueryKey>
  >({
    queryKey: getApisAutoscalingV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisAutoscalingV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV1Index<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v1.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisAutoscalingV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisAutoscalingV1HorizontalpodautoscalersQueryKey() {
  return ['apis', '/apis/autoscaling/v1/horizontalpodautoscalers'] as const
}

export function getApisAutoscalingV1HorizontalpodautoscalersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV1HorizontalpodautoscalersQueryKey>
  >({
    queryKey: getApisAutoscalingV1HorizontalpodautoscalersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v1.horizontalpodautoscalers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV1HorizontalpodautoscalersQueryKey>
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
      ...getApisAutoscalingV1HorizontalpodautoscalersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV1Horizontalpodautoscalers<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV1HorizontalpodautoscalersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v1.horizontalpodautoscalers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV1HorizontalpodautoscalersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey(
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers',
    params,
    keyArgs,
  ] as const
}

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey>
  >({
    queryKey: getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(params)
        .horizontalpodautoscalers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey>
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
      ...getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalers<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryKey>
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
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]) {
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
        .namespaces(params)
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0]) {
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
        .namespaces(params)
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    params,
    params2,
  ] as const
}

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryKey>
  >({
    queryKey: getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryKey
        >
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
      ...getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersName<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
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
        .namespaces(params)
        .horizontalpodautoscalers(params2)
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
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
        .namespaces(params)
        .horizontalpodautoscalers(params2)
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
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
        .namespaces(params)
        .horizontalpodautoscalers(params2)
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v1/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey
    >
  >({
    queryKey: getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v1
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey
        >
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
      ...getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatus<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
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
        .namespaces(params)
        .horizontalpodautoscalers(params2)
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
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
        .namespaces(params)
        .horizontalpodautoscalers(params2)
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
  params: Parameters<typeof client.apis.autoscaling.v1.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getApisAutoscalingV1WatchHorizontalpodautoscalersQueryOptions<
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
>(options?: Parameters<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV1WatchHorizontalpodautoscalersQueryKey>
  >({
    queryKey: getApisAutoscalingV1WatchHorizontalpodautoscalersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV1WatchHorizontalpodautoscalersQueryKey>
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
      ...getApisAutoscalingV1WatchHorizontalpodautoscalersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV1WatchHorizontalpodautoscalers<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV1WatchHorizontalpodautoscalersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v1.watch.horizontalpodautoscalers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV1WatchHorizontalpodautoscalersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey(
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers',
    params,
  ] as const
}

export function getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<
      typeof client.apis.autoscaling.v1.watch.namespaces
    >['horizontalpodautoscalers']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey>
  >({
    queryKey: getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v1.watch
        .namespaces(params)
        .horizontalpodautoscalers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey
        >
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
      ...getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalers<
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
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v1/watch/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    params,
    params2,
  ] as const
}

export function getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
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
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<
      typeof getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey
    >
  >({
    queryKey: getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v1.watch
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey
        >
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
      ...getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersName<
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
  params: Parameters<typeof client.apis.autoscaling.v1.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v1.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
