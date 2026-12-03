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

export function getApisCertificatesK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/'] as const
}

export function getApisCertificatesK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCertificatesK8sIoV1CertificatesigningrequestsQueryKey(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests', keyArgs] as const
}

export function getApisCertificatesK8sIoV1CertificatesigningrequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1CertificatesigningrequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'certificates.k8s.io'
      ].v1.certificatesigningrequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1Certificatesigningrequests<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1CertificatesigningrequestsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1Certificatesigningrequests<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1CertificatesigningrequestsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisCertificatesK8sIoV1CertificatesigningrequestsMutationKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests', 'POST'] as const
}

export function getPostApisCertificatesK8sIoV1CertificatesigningrequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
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
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisCertificatesK8sIoV1CertificatesigningrequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'certificates.k8s.io'
      ].v1.certificatesigningrequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisCertificatesK8sIoV1Certificatesigningrequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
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
  const mutationDefaults = getPostApisCertificatesK8sIoV1CertificatesigningrequestsMutationOptions<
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

export function getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsMutationKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests', 'DELETE'] as const
}

export function getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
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
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'certificates.k8s.io'
      ].v1.certificatesigningrequests.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisCertificatesK8sIoV1Certificatesigningrequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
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
    getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsMutationOptions<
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

export function getApisCertificatesK8sIoV1CertificatesigningrequestsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}', params] as const
}

export function getApisCertificatesK8sIoV1CertificatesigningrequestsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1CertificatesigningrequestsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1CertificatesigningrequestsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1CertificatesigningrequestsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}', 'PUT'] as const
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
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
    getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationOptions<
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

export function getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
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
    getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationOptions<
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

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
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
    getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameMutationOptions<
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

export function getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalQueryKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    params,
  ] as const
}

export function getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
    >['approval']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .approval.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['approval']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['approval']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['approval']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['approval']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    'PUT',
  ] as const
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .approval.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['approval']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['put']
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
    getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalMutationOptions<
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

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    'PATCH',
  ] as const
}

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .approval.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['approval']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['patch']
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
    getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalMutationOptions<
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

export function getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusQueryKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    params,
  ] as const
}

export function getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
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
    getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusMutationOptions<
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

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .certificatesigningrequests(params)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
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
    getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusMutationOptions<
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

export function getApisCertificatesK8sIoV1ClustertrustbundlesQueryKey(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles', keyArgs] as const
}

export function getApisCertificatesK8sIoV1ClustertrustbundlesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1ClustertrustbundlesQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1ClustertrustbundlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1.clustertrustbundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1Clustertrustbundles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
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
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1ClustertrustbundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1ClustertrustbundlesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1Clustertrustbundles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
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
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1ClustertrustbundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1ClustertrustbundlesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisCertificatesK8sIoV1ClustertrustbundlesMutationKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles', 'POST'] as const
}

export function getPostApisCertificatesK8sIoV1ClustertrustbundlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisCertificatesK8sIoV1ClustertrustbundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1.clustertrustbundles.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisCertificatesK8sIoV1Clustertrustbundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']>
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
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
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
  const mutationDefaults = getPostApisCertificatesK8sIoV1ClustertrustbundlesMutationOptions<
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

export function getDeleteApisCertificatesK8sIoV1ClustertrustbundlesMutationKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles', 'DELETE'] as const
}

export function getDeleteApisCertificatesK8sIoV1ClustertrustbundlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisCertificatesK8sIoV1ClustertrustbundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'certificates.k8s.io'
      ].v1.clustertrustbundles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisCertificatesK8sIoV1Clustertrustbundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']>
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
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
          >[0]
          options?: Parameters<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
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
  const mutationDefaults = getDeleteApisCertificatesK8sIoV1ClustertrustbundlesMutationOptions<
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

export function getApisCertificatesK8sIoV1ClustertrustbundlesNameQueryKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
) {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}', params] as const
}

export function getApisCertificatesK8sIoV1ClustertrustbundlesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: Parameters<
    ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1ClustertrustbundlesNameQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1ClustertrustbundlesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .clustertrustbundles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1ClustertrustbundlesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1ClustertrustbundlesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1ClustertrustbundlesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1ClustertrustbundlesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1ClustertrustbundlesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1ClustertrustbundlesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisCertificatesK8sIoV1ClustertrustbundlesNameMutationKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}', 'PUT'] as const
}

export function getPutApisCertificatesK8sIoV1ClustertrustbundlesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisCertificatesK8sIoV1ClustertrustbundlesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .clustertrustbundles(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisCertificatesK8sIoV1ClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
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
  const mutationDefaults = getPutApisCertificatesK8sIoV1ClustertrustbundlesNameMutationOptions<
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

export function getDeleteApisCertificatesK8sIoV1ClustertrustbundlesNameMutationKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}', 'DELETE'] as const
}

export function getDeleteApisCertificatesK8sIoV1ClustertrustbundlesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisCertificatesK8sIoV1ClustertrustbundlesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .clustertrustbundles(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisCertificatesK8sIoV1ClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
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
  const mutationDefaults = getDeleteApisCertificatesK8sIoV1ClustertrustbundlesNameMutationOptions<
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

export function getPatchApisCertificatesK8sIoV1ClustertrustbundlesNameMutationKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}', 'PATCH'] as const
}

export function getPatchApisCertificatesK8sIoV1ClustertrustbundlesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisCertificatesK8sIoV1ClustertrustbundlesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .clustertrustbundles(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisCertificatesK8sIoV1ClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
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
  const mutationDefaults = getPatchApisCertificatesK8sIoV1ClustertrustbundlesNameMutationOptions<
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

export function getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsQueryKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    params,
    keyArgs,
  ] as const
}

export function getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
      >['podcertificaterequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
      >['podcertificaterequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    'POST',
  ] as const
}

export function getPostApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['post']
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
    getPostApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsMutationOptions<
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

export function getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    'DELETE',
  ] as const
}

export function getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['delete']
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
    getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsMutationOptions<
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

export function getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameQueryKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    params,
    params2,
  ] as const
}

export function getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
      >['podcertificaterequests']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameQueryKey
    >
  >({
    queryKey: getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    'PUT',
  ] as const
}

export function getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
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
    getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationOptions<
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

export function getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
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
    getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationOptions<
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

export function getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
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
    getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameMutationOptions<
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

export function getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusQueryKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
      >['podcertificaterequests']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusQueryKey
    >
  >({
    queryKey: getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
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
    getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusMutationOptions<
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

export function getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1
        .namespaces(params)
        .podcertificaterequests(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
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
    getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusMutationOptions<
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

export function getApisCertificatesK8sIoV1PodcertificaterequestsQueryKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/podcertificaterequests'] as const
}

export function getApisCertificatesK8sIoV1PodcertificaterequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1PodcertificaterequestsQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1PodcertificaterequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'certificates.k8s.io'
      ].v1.podcertificaterequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1Podcertificaterequests<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']>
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
              (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1PodcertificaterequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1PodcertificaterequestsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1Podcertificaterequests<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']>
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
              (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1PodcertificaterequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1PodcertificaterequestsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCertificatesK8sIoV1WatchCertificatesigningrequestsQueryKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests'] as const
}

export function getApisCertificatesK8sIoV1WatchCertificatesigningrequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1WatchCertificatesigningrequestsQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1WatchCertificatesigningrequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'certificates.k8s.io'
      ].v1.watch.certificatesigningrequests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1WatchCertificatesigningrequests<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchCertificatesigningrequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1WatchCertificatesigningrequestsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1WatchCertificatesigningrequests<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchCertificatesigningrequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1WatchCertificatesigningrequestsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameQueryKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests/{name}',
    params,
  ] as const
}

export function getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
        .certificatesigningrequests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1WatchCertificatesigningrequestsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1WatchCertificatesigningrequestsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCertificatesK8sIoV1WatchClustertrustbundlesQueryKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/watch/clustertrustbundles'] as const
}

export function getApisCertificatesK8sIoV1WatchClustertrustbundlesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1WatchClustertrustbundlesQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1WatchClustertrustbundlesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'certificates.k8s.io'
      ].v1.watch.clustertrustbundles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1WatchClustertrustbundles<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchClustertrustbundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1WatchClustertrustbundlesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1WatchClustertrustbundles<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchClustertrustbundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1WatchClustertrustbundlesQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCertificatesK8sIoV1WatchClustertrustbundlesNameQueryKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
  >[0],
) {
  return ['apis', '/apis/certificates.k8s.io/v1/watch/clustertrustbundles/{name}', params] as const
}

export function getApisCertificatesK8sIoV1WatchClustertrustbundlesNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1WatchClustertrustbundlesNameQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1WatchClustertrustbundlesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
        .clustertrustbundles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1WatchClustertrustbundlesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchClustertrustbundlesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1WatchClustertrustbundlesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1WatchClustertrustbundlesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchClustertrustbundlesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1WatchClustertrustbundlesNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsQueryKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/watch/namespaces/{namespace}/podcertificaterequests',
    params,
  ] as const
}

export function getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
    >['podcertificaterequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsQueryKey
    >
  >({
    queryKey:
      getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
        .namespaces(params)
        .podcertificaterequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
              >['podcertificaterequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
      >['podcertificaterequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
              >['podcertificaterequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
      >['podcertificaterequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameQueryKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/watch/namespaces/{namespace}/podcertificaterequests/{name}',
    params,
    params2,
  ] as const
}

export function getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
      >['podcertificaterequests']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
            >['podcertificaterequests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameQueryKey
    >
  >({
    queryKey: getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
        .namespaces(params)
        .podcertificaterequests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
                >['podcertificaterequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']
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
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
                >['podcertificaterequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisCertificatesK8sIoV1WatchPodcertificaterequestsQueryKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/watch/podcertificaterequests'] as const
}

export function getApisCertificatesK8sIoV1WatchPodcertificaterequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisCertificatesK8sIoV1WatchPodcertificaterequestsQueryKey>
  >({
    queryKey: getApisCertificatesK8sIoV1WatchPodcertificaterequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis[
        'certificates.k8s.io'
      ].v1.watch.podcertificaterequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisCertificatesK8sIoV1WatchPodcertificaterequests<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchPodcertificaterequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisCertificatesK8sIoV1WatchPodcertificaterequestsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisCertificatesK8sIoV1WatchPodcertificaterequests<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisCertificatesK8sIoV1WatchPodcertificaterequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisCertificatesK8sIoV1WatchPodcertificaterequestsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
