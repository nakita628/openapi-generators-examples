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

export function getApisEventsK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/events.k8s.io/v1/'] as const
}

export function getApisEventsK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisEventsK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisEventsK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisEventsK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisEventsK8sIoV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisEventsK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisEventsK8sIoV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisEventsK8sIoV1EventsQueryKey() {
  return ['apis', '/apis/events.k8s.io/v1/events'] as const
}

export function getApisEventsK8sIoV1EventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisEventsK8sIoV1EventsQueryKey>
  >({
    queryKey: getApisEventsK8sIoV1EventsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisEventsK8sIoV1Events<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisEventsK8sIoV1EventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisEventsK8sIoV1Events<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1EventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisEventsK8sIoV1EventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events', params, keyArgs] as const
}

export function getApisEventsK8sIoV1NamespacesNamespaceEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey>
  >({
    queryKey: getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisEventsK8sIoV1NamespacesNamespaceEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisEventsK8sIoV1NamespacesNamespaceEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisEventsK8sIoV1NamespacesNamespaceEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1NamespacesNamespaceEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisEventsK8sIoV1NamespacesNamespaceEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisEventsK8sIoV1NamespacesNamespaceEventsMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events', 'POST'] as const
}

export function getPostApisEventsK8sIoV1NamespacesNamespaceEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisEventsK8sIoV1NamespacesNamespaceEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(params)
        .events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisEventsK8sIoV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['post']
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
  const mutationDefaults = getPostApisEventsK8sIoV1NamespacesNamespaceEventsMutationOptions<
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

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events', 'DELETE'] as const
}

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(params)
        .events.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisEventsK8sIoV1NamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['namespaces']
              >['events']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['events.k8s.io']['v1']['namespaces']
            >['events']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['events.k8s.io']['v1']['namespaces']
            >['events']['delete']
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
  const mutationDefaults = getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsMutationOptions<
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

export function getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
) {
  return [
    'apis',
    '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}',
    params,
    params2,
  ] as const
}

export function getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey>
  >({
    queryKey: getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(params)
        .events(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisEventsK8sIoV1NamespacesNamespaceEventsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'PUT'] as const
}

export function getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(params)
        .events(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
  const mutationDefaults = getPutApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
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

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'DELETE'] as const
}

export function getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(params)
        .events(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
  const mutationDefaults = getDeleteApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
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

export function getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey() {
  return ['apis', '/apis/events.k8s.io/v1/namespaces/{namespace}/events/{name}', 'PATCH'] as const
}

export function getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1
        .namespaces(params)
        .events(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisEventsK8sIoV1NamespacesNamespaceEventsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['events.k8s.io']['v1']['namespaces']>['events']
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
  const mutationDefaults = getPatchApisEventsK8sIoV1NamespacesNamespaceEventsNameMutationOptions<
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

export function getApisEventsK8sIoV1WatchEventsQueryKey() {
  return ['apis', '/apis/events.k8s.io/v1/watch/events'] as const
}

export function getApisEventsK8sIoV1WatchEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisEventsK8sIoV1WatchEventsQueryKey>
  >({
    queryKey: getApisEventsK8sIoV1WatchEventsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.watch.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisEventsK8sIoV1WatchEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1WatchEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisEventsK8sIoV1WatchEventsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisEventsK8sIoV1WatchEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1WatchEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisEventsK8sIoV1WatchEventsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return ['apis', '/apis/events.k8s.io/v1/watch/namespaces/{namespace}/events', params] as const
}

export function getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
          >['events']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey>
  >({
    queryKey: getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.watch
        .namespaces(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisEventsK8sIoV1WatchNamespacesNamespaceEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
              >['events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
      >['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisEventsK8sIoV1WatchNamespacesNamespaceEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
        >['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
              >['events']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
      >['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisEventsK8sIoV1WatchNamespacesNamespaceEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
  >[0],
) {
  return [
    'apis',
    '/apis/events.k8s.io/v1/watch/namespaces/{namespace}/events/{name}',
    params,
    params2,
  ] as const
}

export function getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey>
  >({
    queryKey: getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['events.k8s.io'].v1.watch
        .namespaces(params)
        .events(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisEventsK8sIoV1WatchNamespacesNamespaceEventsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
                >['events']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisEventsK8sIoV1WatchNamespacesNamespaceEventsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']
                >['events']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['events.k8s.io']['v1']['watch']['namespaces']>['events']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
