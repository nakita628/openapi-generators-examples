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

export function getApisAutoscalingV2IndexQueryKey() {
  return ['apis', '/apis/autoscaling/v2/'] as const
}

export function getApisAutoscalingV2IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.autoscaling.v2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV2IndexQueryKey>
  >({
    queryKey: getApisAutoscalingV2IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAutoscalingV2Index<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV2IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisAutoscalingV2IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV2Index<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV2IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisAutoscalingV2IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisAutoscalingV2HorizontalpodautoscalersQueryKey() {
  return ['apis', '/apis/autoscaling/v2/horizontalpodautoscalers'] as const
}

export function getApisAutoscalingV2HorizontalpodautoscalersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV2HorizontalpodautoscalersQueryKey>
  >({
    queryKey: getApisAutoscalingV2HorizontalpodautoscalersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v2.horizontalpodautoscalers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAutoscalingV2Horizontalpodautoscalers<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV2HorizontalpodautoscalersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAutoscalingV2HorizontalpodautoscalersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV2Horizontalpodautoscalers<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV2HorizontalpodautoscalersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v2.horizontalpodautoscalers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV2HorizontalpodautoscalersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersQueryKey(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    params,
    keyArgs,
  ] as const
}

export function getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersQueryKey>
  >({
    queryKey: getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v2.namespaces
              >['horizontalpodautoscalers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v2.namespaces
              >['horizontalpodautoscalers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    'POST',
  ] as const
}

export function getPostApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v2.namespaces
              >['horizontalpodautoscalers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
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
    getPostApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersMutationOptions<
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

export function getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers',
    'DELETE',
  ] as const
}

export function getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.namespaces
        >['horizontalpodautoscalers']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.apis.autoscaling.v2.namespaces
          >['horizontalpodautoscalers']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.apis.autoscaling.v2.namespaces
        >['horizontalpodautoscalers']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.apis.autoscaling.v2.namespaces
        >['horizontalpodautoscalers']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.namespaces
        >['horizontalpodautoscalers']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v2.namespaces
              >['horizontalpodautoscalers']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
            >['horizontalpodautoscalers']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.apis.autoscaling.v2.namespaces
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
    getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersMutationOptions<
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

export function getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    params,
    params2,
  ] as const
}

export function getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameQueryKey>
  >({
    queryKey: getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'PUT',
  ] as const
}

export function getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
    getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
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

export function getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
    getDeleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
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

export function getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
    getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameMutationOptions<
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

export function getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey
    >
  >({
    queryKey: getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
    getPutApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationOptions<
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

export function getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationKey() {
  return [
    'apis',
    '/apis/autoscaling/v2/namespaces/{namespace}/horizontalpodautoscalers/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.autoscaling.v2
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.autoscaling.v2.namespaces>['horizontalpodautoscalers']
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
    getPatchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusMutationOptions<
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

export function getApisAutoscalingV2WatchHorizontalpodautoscalersQueryKey() {
  return ['apis', '/apis/autoscaling/v2/watch/horizontalpodautoscalers'] as const
}

export function getApisAutoscalingV2WatchHorizontalpodautoscalersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>
    >['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV2WatchHorizontalpodautoscalersQueryKey>
  >({
    queryKey: getApisAutoscalingV2WatchHorizontalpodautoscalersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisAutoscalingV2WatchHorizontalpodautoscalers<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV2WatchHorizontalpodautoscalersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAutoscalingV2WatchHorizontalpodautoscalersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV2WatchHorizontalpodautoscalers<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAutoscalingV2WatchHorizontalpodautoscalersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.autoscaling.v2.watch.horizontalpodautoscalers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV2WatchHorizontalpodautoscalersQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v2/watch/namespaces/{namespace}/horizontalpodautoscalers',
    params,
  ] as const
}

export function getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<
      typeof client.apis.autoscaling.v2.watch.namespaces
    >['horizontalpodautoscalers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.apis.autoscaling.v2.watch.namespaces
          >['horizontalpodautoscalers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey>
  >({
    queryKey: getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v2.watch
        .namespaces(params)
        .horizontalpodautoscalers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v2.watch.namespaces
              >['horizontalpodautoscalers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.apis.autoscaling.v2.watch.namespaces
      >['horizontalpodautoscalers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.apis.autoscaling.v2.watch.namespaces
        >['horizontalpodautoscalers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.apis.autoscaling.v2.watch.namespaces
              >['horizontalpodautoscalers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.apis.autoscaling.v2.watch.namespaces
      >['horizontalpodautoscalers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
  >[0],
) {
  return [
    'apis',
    '/apis/autoscaling/v2/watch/namespaces/{namespace}/horizontalpodautoscalers/{name}',
    params,
    params2,
  ] as const
}

export function getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              typeof client.apis.autoscaling.v2.watch.namespaces
            >['horizontalpodautoscalers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey
    >
  >({
    queryKey: getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.autoscaling.v2.watch
        .namespaces(params)
        .horizontalpodautoscalers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.apis.autoscaling.v2.watch.namespaces
                >['horizontalpodautoscalers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.autoscaling.v2.watch.namespaces>[0],
  params2: Parameters<
    ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.apis.autoscaling.v2.watch.namespaces
                >['horizontalpodautoscalers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.apis.autoscaling.v2.watch.namespaces>['horizontalpodautoscalers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
