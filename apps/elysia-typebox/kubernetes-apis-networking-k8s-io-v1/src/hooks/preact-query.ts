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

export function getApisNetworkingK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/'] as const
}

export function getApisNetworkingK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisNetworkingK8sIoV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisNetworkingK8sIoV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1IngressclassesQueryKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', keyArgs] as const
}

export function getApisNetworkingK8sIoV1IngressclassesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1IngressclassesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1IngressclassesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1Ingressclasses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IngressclassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1IngressclassesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1Ingressclasses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IngressclassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1IngressclassesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisNetworkingK8sIoV1IngressclassesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', 'POST'] as const
}

export function getPostApisNetworkingK8sIoV1IngressclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1IngressclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1Ingressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['post']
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
  const mutationDefaults = getPostApisNetworkingK8sIoV1IngressclassesMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1IngressclassesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1IngressclassesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1IngressclassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ingressclasses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1Ingressclasses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1IngressclassesMutationOptions<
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

export function getApisNetworkingK8sIoV1IngressclassesNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', params] as const
}

export function getApisNetworkingK8sIoV1IngressclassesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1IngressclassesNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1IngressclassesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ingressclasses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1IngressclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IngressclassesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1IngressclassesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1IngressclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IngressclassesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1IngressclassesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1IngressclassesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'PUT'] as const
}

export function getPutApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1IngressclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ingressclasses(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['put']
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
  const mutationDefaults = getPutApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1IngressclassesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1IngressclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ingressclasses(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1IngressclassesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingressclasses/{name}', 'PATCH'] as const
}

export function getPatchApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1IngressclassesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ingressclasses(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1IngressclassesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingressclasses']>['patch']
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
  const mutationDefaults = getPatchApisNetworkingK8sIoV1IngressclassesNameMutationOptions<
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

export function getApisNetworkingK8sIoV1IngressesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ingresses'] as const
}

export function getApisNetworkingK8sIoV1IngressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1IngressesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1IngressesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ingresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1Ingresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IngressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1IngressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1Ingresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IngressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ingresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1IngressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1IpaddressesQueryKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', keyArgs] as const
}

export function getApisNetworkingK8sIoV1IpaddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1IpaddressesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1IpaddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1Ipaddresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IpaddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1IpaddressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1Ipaddresses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IpaddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1IpaddressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisNetworkingK8sIoV1IpaddressesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', 'POST'] as const
}

export function getPostApisNetworkingK8sIoV1IpaddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1IpaddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1Ipaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['post']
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
  const mutationDefaults = getPostApisNetworkingK8sIoV1IpaddressesMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1IpaddressesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1IpaddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1IpaddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.ipaddresses.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1Ipaddresses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1IpaddressesMutationOptions<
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

export function getApisNetworkingK8sIoV1IpaddressesNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', params] as const
}

export function getApisNetworkingK8sIoV1IpaddressesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1IpaddressesNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1IpaddressesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ipaddresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1IpaddressesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IpaddressesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1IpaddressesNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1IpaddressesName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1IpaddressesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1IpaddressesNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1IpaddressesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'PUT'] as const
}

export function getPutApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1IpaddressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ipaddresses(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['put']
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
  const mutationDefaults = getPutApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1IpaddressesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1IpaddressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ipaddresses(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1IpaddressesNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/ipaddresses/{name}', 'PATCH'] as const
}

export function getPatchApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1IpaddressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .ipaddresses(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1IpaddressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['ipaddresses']>['patch']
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
  const mutationDefaults = getPatchApisNetworkingK8sIoV1IpaddressesNameMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses',
    params,
    keyArgs,
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceIngressesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses', 'POST'] as const
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['post']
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
  const mutationDefaults = getPostApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['ingresses']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['ingresses']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['ingresses']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['ingresses']['delete']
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
    getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    params,
    params2,
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'PUT',
  ] as const
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
    getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
    getDeleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
    getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
    getPutApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/ingresses/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .ingresses(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['ingresses']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['ingresses']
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
    getPatchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
    >['networkpolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    params,
    keyArgs,
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
    >['networkpolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .networkpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    'POST',
  ] as const
}

export function getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .networkpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['post']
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
    getPostApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies',
    'DELETE',
  ] as const
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .networkpolicies.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
        >['networkpolicies']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']['delete']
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
    getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesMutationOptions<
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

export function getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    params,
    params2,
  ] as const
}

export function getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .networkpolicies(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'PUT',
  ] as const
}

export function getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .networkpolicies(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
    getPutApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .networkpolicies(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
    getDeleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/namespaces/{namespace}/networkpolicies/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
            >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .namespaces(params)
        .networkpolicies(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
          >['networkpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['namespaces']>['networkpolicies']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
                >['networkpolicies']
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
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['namespaces']
              >['networkpolicies']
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
    getPatchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameMutationOptions<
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

export function getApisNetworkingK8sIoV1NetworkpoliciesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/networkpolicies'] as const
}

export function getApisNetworkingK8sIoV1NetworkpoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1NetworkpoliciesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1NetworkpoliciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.networkpolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1Networkpolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NetworkpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1NetworkpoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1Networkpolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1NetworkpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1NetworkpoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1ServicecidrsQueryKey(
  options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', keyArgs] as const
}

export function getApisNetworkingK8sIoV1ServicecidrsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1ServicecidrsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1Servicecidrs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1ServicecidrsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1Servicecidrs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1ServicecidrsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisNetworkingK8sIoV1ServicecidrsMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', 'POST'] as const
}

export function getPostApisNetworkingK8sIoV1ServicecidrsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisNetworkingK8sIoV1ServicecidrsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisNetworkingK8sIoV1Servicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['post']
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
  const mutationDefaults = getPostApisNetworkingK8sIoV1ServicecidrsMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1ServicecidrsMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1ServicecidrsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>[0]
      options?: Parameters<
        (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1ServicecidrsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.servicecidrs.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1Servicecidrs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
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
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1ServicecidrsMutationOptions<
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

export function getApisNetworkingK8sIoV1ServicecidrsNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', params] as const
}

export function getApisNetworkingK8sIoV1ServicecidrsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1ServicecidrsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1ServicecidrsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1ServicecidrsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1ServicecidrsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1ServicecidrsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'PUT'] as const
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1ServicecidrsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['put']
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
  const mutationDefaults = getPutApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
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

export function getDeleteApisNetworkingK8sIoV1ServicecidrsNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'DELETE'] as const
}

export function getDeleteApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisNetworkingK8sIoV1ServicecidrsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['delete']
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
  const mutationDefaults = getDeleteApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}', 'PATCH'] as const
}

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1ServicecidrsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1ServicecidrsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['patch']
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
  const mutationDefaults = getPatchApisNetworkingK8sIoV1ServicecidrsNameMutationOptions<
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

export function getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', params] as const
}

export function getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1ServicecidrsNameStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameStatusMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', 'PUT'] as const
}

export function getPutApisNetworkingK8sIoV1ServicecidrsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisNetworkingK8sIoV1ServicecidrsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(params)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
  const mutationDefaults = getPutApisNetworkingK8sIoV1ServicecidrsNameStatusMutationOptions<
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

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusMutationKey() {
  return ['apis', '/apis/networking.k8s.io/v1/servicecidrs/{name}/status', 'PATCH'] as const
}

export function getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1
        .servicecidrs(params)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisNetworkingK8sIoV1ServicecidrsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['servicecidrs']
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
  const mutationDefaults = getPatchApisNetworkingK8sIoV1ServicecidrsNameStatusMutationOptions<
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

export function getApisNetworkingK8sIoV1WatchIngressclassesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ingressclasses'] as const
}

export function getApisNetworkingK8sIoV1WatchIngressclassesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressclassesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchIngressclassesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ingressclasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchIngressclasses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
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
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressclassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIngressclassesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchIngressclasses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']>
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
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressclassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIngressclassesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ingressclasses/{name}', params] as const
}

export function getApisNetworkingK8sIoV1WatchIngressclassesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .ingressclasses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchIngressclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIngressclassesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchIngressclassesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressclassesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingressclasses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIngressclassesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchIngressesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ingresses'] as const
}

export function getApisNetworkingK8sIoV1WatchIngressesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchIngressesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ingresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchIngresses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIngressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchIngresses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIngressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIngressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchIpaddressesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ipaddresses'] as const
}

export function getApisNetworkingK8sIoV1WatchIpaddressesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchIpaddressesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchIpaddressesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.ipaddresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchIpaddresses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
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
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIpaddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIpaddressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchIpaddresses<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']>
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
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIpaddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIpaddressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/watch/ipaddresses/{name}', params] as const
}

export function getApisNetworkingK8sIoV1WatchIpaddressesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .ipaddresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchIpaddressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIpaddressesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchIpaddressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchIpaddressesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['ipaddresses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchIpaddressesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/ingresses',
    params,
  ] as const
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['ingresses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .namespaces(params)
        .ingresses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchNamespacesNamespaceIngresses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['ingresses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchNamespacesNamespaceIngresses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['ingresses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>['ingresses']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/ingresses/{name}',
    params,
    params2,
  ] as const
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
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
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>['ingresses']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['ingresses']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['ingresses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .namespaces(params)
        .ingresses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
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
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>['ingresses']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                >['ingresses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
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
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>['ingresses']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                >['ingresses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['ingresses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/networkpolicies',
    params,
  ] as const
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .namespaces(params)
        .networkpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['networkpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
              >['networkpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/networking.k8s.io/v1/watch/namespaces/{namespace}/networkpolicies/{name}',
    params,
    params2,
  ] as const
}

export function getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
      >['networkpolicies']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
            >['networkpolicies']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .namespaces(params)
        .networkpolicies(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                >['networkpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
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
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
          >['networkpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
    >['networkpolicies']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
                >['networkpolicies']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['namespaces']
        >['networkpolicies']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/networkpolicies'] as const
}

export function getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.networkpolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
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
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchNetworkpolicies<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']>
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
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['networkpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchNetworkpoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchServicecidrsQueryKey() {
  return ['apis', '/apis/networking.k8s.io/v1/watch/servicecidrs'] as const
}

export function getApisNetworkingK8sIoV1WatchServicecidrsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchServicecidrsQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchServicecidrsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch.servicecidrs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchServicecidrs<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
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
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchServicecidrsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchServicecidrsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchServicecidrs<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']>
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
              (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchServicecidrsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchServicecidrsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0],
) {
  return ['apis', '/apis/networking.k8s.io/v1/watch/servicecidrs/{name}', params] as const
}

export function getApisNetworkingK8sIoV1WatchServicecidrsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey>
  >({
    queryKey: getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['networking.k8s.io'].v1.watch
        .servicecidrs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisNetworkingK8sIoV1WatchServicecidrsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisNetworkingK8sIoV1WatchServicecidrsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisNetworkingK8sIoV1WatchServicecidrsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisNetworkingK8sIoV1WatchServicecidrsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['networking.k8s.io']['v1']['watch']['servicecidrs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisNetworkingK8sIoV1WatchServicecidrsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
