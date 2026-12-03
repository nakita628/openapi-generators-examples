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

export function getApisRbacAuthorizationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/'] as const
}

export function getApisRbacAuthorizationK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', keyArgs] as const
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.clusterrolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
      >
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1ClusterrolebindingsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', 'POST'] as const
}

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.clusterrolebindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['post']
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
  const mutationDefaults = getPostApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', 'DELETE'] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.clusterrolebindings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1Clusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']['delete']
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
  const mutationDefaults = getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
) {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}', params] as const
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterrolebindings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}', 'PUT'] as const
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterrolebindings(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
  const mutationDefaults = getPutApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterrolebindings(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
    getDeleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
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

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/{name}', 'PATCH'] as const
}

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterrolebindings(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterrolebindings']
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
    getPatchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', keyArgs] as const
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1Clusterroles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1ClusterrolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1Clusterroles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']>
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1ClusterrolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolesMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', 'POST'] as const
}

export function getPostApisRbacAuthorizationK8sIoV1ClusterrolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisRbacAuthorizationK8sIoV1ClusterrolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisRbacAuthorizationK8sIoV1Clusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['post']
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
  const mutationDefaults = getPostApisRbacAuthorizationK8sIoV1ClusterrolesMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles', 'DELETE'] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.clusterroles.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1Clusterroles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']['delete']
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
  const mutationDefaults = getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
) {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', params] as const
}

export function getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterroles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1ClusterrolesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'PUT'] as const
}

export function getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterroles(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
  const mutationDefaults = getPutApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'DELETE'] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterroles(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
  const mutationDefaults = getDeleteApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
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

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/clusterroles/{name}', 'PATCH'] as const
}

export function getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .clusterroles(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisRbacAuthorizationK8sIoV1ClusterrolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['clusterroles']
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
  const mutationDefaults = getPatchApisRbacAuthorizationK8sIoV1ClusterrolesNameMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    params,
    keyArgs,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .rolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    'POST',
  ] as const
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .rolebindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['post']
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
    getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .rolebindings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']['delete']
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
    getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    params,
    params2,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['rolebindings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .rolebindings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['rolebindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'PUT',
  ] as const
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .rolebindings(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
    getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .rolebindings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
    getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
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

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/rolebindings/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .rolebindings(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['rolebindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['rolebindings']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['rolebindings']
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
    getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['roles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    params,
    keyArgs,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
    >['roles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
      >['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    'POST',
  ] as const
}

export function getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['post']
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
    getPostApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
          >['roles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .roles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
        >['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']['delete']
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
    getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    params,
    params2,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'PUT',
  ] as const
}

export function getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .roles(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
    getPutApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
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

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .roles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
    getDeleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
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

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey() {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/namespaces/{namespace}/roles/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
            >['roles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1
        .namespaces(params)
        .roles(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']>['roles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
                >['roles']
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
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['namespaces']
              >['roles']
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
    getPatchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameMutationOptions<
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

export function getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/rolebindings'] as const
}

export function getApisRbacAuthorizationK8sIoV1RolebindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.rolebindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1Rolebindings<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1RolebindingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1Rolebindings<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']>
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1RolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1RolebindingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1RolesQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/roles'] as const
}

export function getApisRbacAuthorizationK8sIoV1RolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1RolesQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1RolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1Roles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1RolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1RolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1Roles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1RolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1RolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings'] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.watch.clusterrolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchClusterrolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchClusterrolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
      >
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings/{name}',
    params,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .clusterrolebindings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterrolebindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles'] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.watch.clusterroles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchClusterroles<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchClusterroles<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
      >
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchClusterrolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
  >[0],
) {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles/{name}', params] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .clusterroles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchClusterrolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchClusterrolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['clusterroles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings',
    params,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .namespaces(params)
        .rolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['rolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['rolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/rolebindings/{name}',
    params,
    params2,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['rolebindings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['rolebindings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey
    >
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .namespaces(params)
        .rolebindings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                >['rolebindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['rolebindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['rolebindings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                >['rolebindings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['rolebindings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles',
    params,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .namespaces(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
              >['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']
  >[0],
) {
  return [
    'apis',
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/{namespace}/roles/{name}',
    params,
    params2,
  ] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
      >['roles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
            >['roles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch
        .namespaces(params)
        .roles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                >['roles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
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
            (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
          >['roles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
  >[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
    >['roles']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
                >['roles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['namespaces']
        >['roles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/rolebindings'] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'rbac.authorization.k8s.io'
      ].v1.watch.rolebindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchRolebindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
      >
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['rolebindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchRolebindingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey() {
  return ['apis', '/apis/rbac.authorization.k8s.io/v1/watch/roles'] as const
}

export function getApisRbacAuthorizationK8sIoV1WatchRolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey>
  >({
    queryKey: getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['rbac.authorization.k8s.io'].v1.watch.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisRbacAuthorizationK8sIoV1WatchRoles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisRbacAuthorizationK8sIoV1WatchRoles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']>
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
              (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisRbacAuthorizationK8sIoV1WatchRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['rbac.authorization.k8s.io']['v1']['watch']['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisRbacAuthorizationK8sIoV1WatchRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
