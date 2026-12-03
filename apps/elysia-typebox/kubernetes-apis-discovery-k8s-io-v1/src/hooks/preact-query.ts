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

export function getApisDiscoveryK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/discovery.k8s.io/v1/'] as const
}

export function getApisDiscoveryK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisDiscoveryK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisDiscoveryK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisDiscoveryK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisDiscoveryK8sIoV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisDiscoveryK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisDiscoveryK8sIoV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisDiscoveryK8sIoV1EndpointslicesQueryKey() {
  return ['apis', '/apis/discovery.k8s.io/v1/endpointslices'] as const
}

export function getApisDiscoveryK8sIoV1EndpointslicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisDiscoveryK8sIoV1EndpointslicesQueryKey>
  >({
    queryKey: getApisDiscoveryK8sIoV1EndpointslicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.endpointslices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisDiscoveryK8sIoV1Endpointslices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1EndpointslicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisDiscoveryK8sIoV1EndpointslicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisDiscoveryK8sIoV1Endpointslices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1EndpointslicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisDiscoveryK8sIoV1EndpointslicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
    >['endpointslices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    params,
    keyArgs,
  ] as const
}

export function getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
    >['endpointslices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey>
  >({
    queryKey: getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(params)
        .endpointslices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
      >['endpointslices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
      >['endpointslices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesMutationKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    'POST',
  ] as const
}

export function getPostApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(params)
        .endpointslices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['post']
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
    getPostApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesMutationOptions<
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

export function getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesMutationKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices',
    'DELETE',
  ] as const
}

export function getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
          >['endpointslices']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(params)
        .endpointslices.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
        >['endpointslices']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']['delete']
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
    getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesMutationOptions<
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

export function getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryKey(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    params,
    params2,
  ] as const
}

export function getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryKey>
  >({
    queryKey: getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(params)
        .endpointslices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    'PUT',
  ] as const
}

export function getPutApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(params)
        .endpointslices(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
    getPutApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationOptions<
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

export function getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(params)
        .endpointslices(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
    getDeleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationOptions<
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

export function getPatchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationKey() {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
            >['endpointslices']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(params)
        .endpointslices(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                >['endpointslices']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
              >['endpointslices']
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
    getPatchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameMutationOptions<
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

export function getApisDiscoveryK8sIoV1WatchEndpointslicesQueryKey() {
  return ['apis', '/apis/discovery.k8s.io/v1/watch/endpointslices'] as const
}

export function getApisDiscoveryK8sIoV1WatchEndpointslicesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisDiscoveryK8sIoV1WatchEndpointslicesQueryKey>
  >({
    queryKey: getApisDiscoveryK8sIoV1WatchEndpointslicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.watch.endpointslices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisDiscoveryK8sIoV1WatchEndpointslices<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1WatchEndpointslicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisDiscoveryK8sIoV1WatchEndpointslicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisDiscoveryK8sIoV1WatchEndpointslices<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1WatchEndpointslicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisDiscoveryK8sIoV1WatchEndpointslicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices',
    params,
  ] as const
}

export function getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey>
  >({
    queryKey: getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
        .namespaces(params)
        .endpointslices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslices<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
              >['endpointslices']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslices<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
              >['endpointslices']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']
  >[0],
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices/{name}',
    params,
    params2,
  ] as const
}

export function getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
            >['endpointslices']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey>
  >({
    queryKey: getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
        .namespaces(params)
        .endpointslices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
                >['endpointslices']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
          >['endpointslices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
                >['endpointslices']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
        >['endpointslices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
