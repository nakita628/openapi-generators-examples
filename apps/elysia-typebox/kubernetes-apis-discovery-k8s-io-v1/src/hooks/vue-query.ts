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

export function getApisDiscoveryK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/discovery.k8s.io/v1/'] as const
}

export function getApisDiscoveryK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisDiscoveryK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisDiscoveryK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisDiscoveryK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.get({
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

export function getApisDiscoveryK8sIoV1EndpointslicesQueryKey() {
  return ['apis', '/apis/discovery.k8s.io/v1/endpointslices'] as const
}

export function getApisDiscoveryK8sIoV1EndpointslicesQueryOptions(
  options?: Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>[0],
) {
  return {
    queryKey: getApisDiscoveryK8sIoV1EndpointslicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.endpointslices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['endpointslices']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisDiscoveryK8sIoV1EndpointslicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApisDiscoveryK8sIoV1EndpointslicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.endpointslices.get({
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

export function getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
    >['endpointslices']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(toValue(params))
        .endpointslices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(toValue(params))
          .endpointslices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
) {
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
        .namespaces(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
) {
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
        .namespaces(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/namespaces/{namespace}/endpointslices/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1
        .namespaces(toValue(params))
        .endpointslices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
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
                    (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                  >['endpointslices']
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
                    (typeof client.apis)['discovery.k8s.io']['v1']['namespaces']
                  >['endpointslices']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1
          .namespaces(toValue(params))
          .endpointslices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
    >[0]
  >,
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
        .namespaces(toValue(params))
        .endpointslices(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
    >[0]
  >,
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
        .namespaces(toValue(params))
        .endpointslices(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
    >[0]
  >,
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
        .namespaces(toValue(params))
        .endpointslices(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.apis)['discovery.k8s.io']['v1']['namespaces']>['endpointslices']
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
        { mutationFn?: unknown }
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

export function getApisDiscoveryK8sIoV1WatchEndpointslicesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
  >[0],
) {
  return {
    queryKey: getApisDiscoveryK8sIoV1WatchEndpointslicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.watch.endpointslices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['discovery.k8s.io']['v1']['watch']['endpointslices']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisDiscoveryK8sIoV1WatchEndpointslicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApisDiscoveryK8sIoV1WatchEndpointslicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.watch.endpointslices.get({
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

export function getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices',
    toValue(params),
  ] as const
}

export function getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
    >['endpointslices']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .endpointslices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .endpointslices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/discovery.k8s.io/v1/watch/namespaces/{namespace}/endpointslices/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
        .namespaces(toValue(params))
        .endpointslices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
      >['endpointslices']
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
                    (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
                  >['endpointslices']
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
                    (typeof client.apis)['discovery.k8s.io']['v1']['watch']['namespaces']
                  >['endpointslices']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['discovery.k8s.io'].v1.watch
          .namespaces(toValue(params))
          .endpointslices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
