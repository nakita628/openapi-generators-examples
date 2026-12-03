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

export function getApisCoordinationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/'] as const
}

export function getApisCoordinationK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCoordinationK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisCoordinationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisCoordinationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCoordinationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCoordinationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCoordinationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCoordinationK8sIoV1LeasesQueryKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/leases'] as const
}

export function getApisCoordinationK8sIoV1LeasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCoordinationK8sIoV1LeasesQueryKey>
  >({
    queryKey: getApisCoordinationK8sIoV1LeasesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1.leases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisCoordinationK8sIoV1Leases<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1LeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCoordinationK8sIoV1LeasesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCoordinationK8sIoV1Leases<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1LeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['leases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCoordinationK8sIoV1LeasesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCoordinationK8sIoV1NamespacesNamespaceLeasesQueryKey(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases',
    params,
    keyArgs,
  ] as const
}

export function getApisCoordinationK8sIoV1NamespacesNamespaceLeasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCoordinationK8sIoV1NamespacesNamespaceLeasesQueryKey>
  >({
    queryKey: getApisCoordinationK8sIoV1NamespacesNamespaceLeasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1
        .namespaces(params)
        .leases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCoordinationK8sIoV1NamespacesNamespaceLeases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
              >['leases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1NamespacesNamespaceLeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCoordinationK8sIoV1NamespacesNamespaceLeasesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCoordinationK8sIoV1NamespacesNamespaceLeases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
              >['leases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1NamespacesNamespaceLeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCoordinationK8sIoV1NamespacesNamespaceLeasesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisCoordinationK8sIoV1NamespacesNamespaceLeasesMutationKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases', 'POST'] as const
}

export function getPostApisCoordinationK8sIoV1NamespacesNamespaceLeasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisCoordinationK8sIoV1NamespacesNamespaceLeasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1
        .namespaces(params)
        .leases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisCoordinationK8sIoV1NamespacesNamespaceLeases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
              >['leases']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['post']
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
  const mutationDefaults = getPostApisCoordinationK8sIoV1NamespacesNamespaceLeasesMutationOptions<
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

export function getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesMutationKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases', 'DELETE'] as const
}

export function getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
          >['leases']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1
        .namespaces(params)
        .leases.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
        >['leases']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
              >['leases']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
            >['leases']['delete']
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
  const mutationDefaults = getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesMutationOptions<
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

export function getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameQueryKey(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
) {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
    params,
    params2,
  ] as const
}

export function getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameQueryKey>
  >({
    queryKey: getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1
        .namespaces(params)
        .leases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationKey() {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
    'PUT',
  ] as const
}

export function getPutApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1
        .namespaces(params)
        .leases(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
    getPutApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationOptions<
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

export function getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationKey() {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1
        .namespaces(params)
        .leases(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
    getDeleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationOptions<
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

export function getPatchApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationKey() {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/namespaces/{namespace}/leases/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1
        .namespaces(params)
        .leases(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisCoordinationK8sIoV1NamespacesNamespaceLeasesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['namespaces']
                >['leases']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['namespaces']>['leases']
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
    getPatchApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameMutationOptions<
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

export function getApisCoordinationK8sIoV1WatchLeasesQueryKey() {
  return ['apis', '/apis/coordination.k8s.io/v1/watch/leases'] as const
}

export function getApisCoordinationK8sIoV1WatchLeasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCoordinationK8sIoV1WatchLeasesQueryKey>
  >({
    queryKey: getApisCoordinationK8sIoV1WatchLeasesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1.watch.leases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisCoordinationK8sIoV1WatchLeases<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1WatchLeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCoordinationK8sIoV1WatchLeasesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCoordinationK8sIoV1WatchLeases<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1WatchLeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['coordination.k8s.io']['v1']['watch']['leases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCoordinationK8sIoV1WatchLeasesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesQueryKey(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/watch/namespaces/{namespace}/leases',
    params,
  ] as const
}

export function getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
    >['leases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesQueryKey>
  >({
    queryKey: getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1.watch
        .namespaces(params)
        .leases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCoordinationK8sIoV1WatchNamespacesNamespaceLeases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
              >['leases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
      >['leases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCoordinationK8sIoV1WatchNamespacesNamespaceLeases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
              >['leases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
      >['leases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameQueryKey(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>['leases']
  >[0],
) {
  return [
    'apis',
    '/apis/coordination.k8s.io/v1/watch/namespaces/{namespace}/leases/{name}',
    params,
    params2,
  ] as const
}

export function getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']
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
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>['leases']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>['leases']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
            >['leases']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameQueryKey>
  >({
    queryKey: getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['coordination.k8s.io'].v1.watch
        .namespaces(params)
        .leases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']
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
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>['leases']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
                >['leases']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']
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
            (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
          >['leases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']>['leases']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
                >['leases']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['coordination.k8s.io']['v1']['watch']['namespaces']
        >['leases']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
