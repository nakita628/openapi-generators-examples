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

export function getApisApiregistrationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/'] as const
}

export function getApisApiregistrationK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiregistrationK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisApiregistrationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiregistrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiregistrationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiregistrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiregistrationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiregistrationK8sIoV1ApiservicesQueryKey(
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', keyArgs] as const
}

export function getApisApiregistrationK8sIoV1ApiservicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesQueryKey>
  >({
    queryKey: getApisApiregistrationK8sIoV1ApiservicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiregistrationK8sIoV1Apiservices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiregistrationK8sIoV1ApiservicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiregistrationK8sIoV1Apiservices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiregistrationK8sIoV1ApiservicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisApiregistrationK8sIoV1ApiservicesMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', 'POST'] as const
}

export function getPostApisApiregistrationK8sIoV1ApiservicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiregistrationK8sIoV1ApiservicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiregistrationK8sIoV1Apiservices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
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
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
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
  const mutationDefaults = getPostApisApiregistrationK8sIoV1ApiservicesMutationOptions<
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

export function getDeleteApisApiregistrationK8sIoV1ApiservicesMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', 'DELETE'] as const
}

export function getDeleteApisApiregistrationK8sIoV1ApiservicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiregistrationK8sIoV1ApiservicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiregistrationK8sIoV1Apiservices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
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
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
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
  const mutationDefaults = getDeleteApisApiregistrationK8sIoV1ApiservicesMutationOptions<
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

export function getApisApiregistrationK8sIoV1ApiservicesNameQueryKey(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
) {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', params] as const
}

export function getApisApiregistrationK8sIoV1ApiservicesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesNameQueryKey>
  >({
    queryKey: getApisApiregistrationK8sIoV1ApiservicesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiregistrationK8sIoV1ApiservicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiregistrationK8sIoV1ApiservicesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiregistrationK8sIoV1ApiservicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiregistrationK8sIoV1ApiservicesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'PUT'] as const
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiregistrationK8sIoV1ApiservicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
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
  const mutationDefaults = getPutApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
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

export function getDeleteApisApiregistrationK8sIoV1ApiservicesNameMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'DELETE'] as const
}

export function getDeleteApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiregistrationK8sIoV1ApiservicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
  const mutationDefaults = getDeleteApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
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

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'PATCH'] as const
}

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisApiregistrationK8sIoV1ApiservicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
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
  const mutationDefaults = getPatchApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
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

export function getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
) {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status', params] as const
}

export function getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey>
  >({
    queryKey: getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameStatusMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status', 'PUT'] as const
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiregistrationK8sIoV1ApiservicesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(params)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
  const mutationDefaults = getPutApisApiregistrationK8sIoV1ApiservicesNameStatusMutationOptions<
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

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status', 'PATCH'] as const
}

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(params)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
  const mutationDefaults = getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusMutationOptions<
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

export function getApisApiregistrationK8sIoV1WatchApiservicesQueryKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/watch/apiservices'] as const
}

export function getApisApiregistrationK8sIoV1WatchApiservicesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiregistrationK8sIoV1WatchApiservicesQueryKey>
  >({
    queryKey: getApisApiregistrationK8sIoV1WatchApiservicesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.watch.apiservices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiregistrationK8sIoV1WatchApiservices<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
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
              (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1WatchApiservicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiregistrationK8sIoV1WatchApiservicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiregistrationK8sIoV1WatchApiservices<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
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
              (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1WatchApiservicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiregistrationK8sIoV1WatchApiservicesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey(
  params: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
  >[0],
) {
  return ['apis', '/apis/apiregistration.k8s.io/v1/watch/apiservices/{name}', params] as const
}

export function getApisApiregistrationK8sIoV1WatchApiservicesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
  >[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey>
  >({
    queryKey: getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.watch
        .apiservices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisApiregistrationK8sIoV1WatchApiservicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisApiregistrationK8sIoV1WatchApiservicesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisApiregistrationK8sIoV1WatchApiservicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisApiregistrationK8sIoV1WatchApiservicesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
