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

export function getApisApiextensionsK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/'] as const
}

export function getApisApiextensionsK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiextensionsK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisApiextensionsK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiextensionsK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiextensionsK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiextensionsK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['apiextensions.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiextensionsK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiextensionsK8sIoV1CustomresourcedefinitionsQueryKey(
  options?: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions', keyArgs] as const
}

export function getApisApiextensionsK8sIoV1CustomresourcedefinitionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsQueryKey>
  >({
    queryKey: getApisApiextensionsK8sIoV1CustomresourcedefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'apiextensions.k8s.io'
      ].v1.customresourcedefinitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiextensionsK8sIoV1Customresourcedefinitions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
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
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiextensionsK8sIoV1CustomresourcedefinitionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiextensionsK8sIoV1Customresourcedefinitions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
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
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiextensionsK8sIoV1CustomresourcedefinitionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisApiextensionsK8sIoV1CustomresourcedefinitionsMutationKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions', 'POST'] as const
}

export function getPostApisApiextensionsK8sIoV1CustomresourcedefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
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
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiextensionsK8sIoV1CustomresourcedefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'apiextensions.k8s.io'
      ].v1.customresourcedefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiextensionsK8sIoV1Customresourcedefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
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
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['post']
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
  const mutationDefaults = getPostApisApiextensionsK8sIoV1CustomresourcedefinitionsMutationOptions<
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

export function getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsMutationKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions', 'DELETE'] as const
}

export function getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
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
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'apiextensions.k8s.io'
      ].v1.customresourcedefinitions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiextensionsK8sIoV1Customresourcedefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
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
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']['delete']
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
    getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsMutationOptions<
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

export function getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}', params] as const
}

export function getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameQueryKey>
  >({
    queryKey: getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1
        .customresourcedefinitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}', 'PUT'] as const
}

export function getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1
        .customresourcedefinitions(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
    getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationOptions<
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

export function getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationKey() {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1
        .customresourcedefinitions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
    getDeleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationOptions<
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

export function getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationKey() {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1
        .customresourcedefinitions(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisApiextensionsK8sIoV1CustomresourcedefinitionsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
    getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameMutationOptions<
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

export function getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusQueryKey(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    params,
  ] as const
}

export function getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusQueryKey>
  >({
    queryKey: getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1
        .customresourcedefinitions(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1
        .customresourcedefinitions(params)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
    getPutApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusMutationOptions<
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

export function getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1
        .customresourcedefinitions(params)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['apiextensions.k8s.io']['v1']['customresourcedefinitions']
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
    getPatchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusMutationOptions<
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

export function getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsQueryKey() {
  return ['apis', '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions'] as const
}

export function getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsQueryKey>
  >({
    queryKey: getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'apiextensions.k8s.io'
      ].v1.watch.customresourcedefinitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiextensionsK8sIoV1WatchCustomresourcedefinitions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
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
              (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiextensionsK8sIoV1WatchCustomresourcedefinitions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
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
              (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
  >[0],
) {
  return [
    'apis',
    '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions/{name}',
    params,
  ] as const
}

export function getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameQueryKey>
  >({
    queryKey: getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiextensions.k8s.io'].v1.watch
        .customresourcedefinitions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiextensions.k8s.io']['v1']['watch']['customresourcedefinitions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
